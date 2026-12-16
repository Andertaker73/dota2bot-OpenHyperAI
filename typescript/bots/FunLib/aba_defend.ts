// let TS accept these Lua globals
declare function GetScriptDirectory(): string;

import * as jmz from "bots/FunLib/jmz_func";
// Avoid static resolution; mirror Lua's pcall(require(...))
let [okLoc, Localization] = pcall(require, GetScriptDirectory() + "/FunLib/localization");
if (!okLoc) Localization = { Get: (_: string) => "Defend here!" };

// eslint-disable-next-line @typescript-eslint/no-var-requires
import Customize = require("bots/Customize/general");

import { Barracks, BotActionDesire, BotMode, BotModeDesire, Lane, Tower, Unit, Vector } from "bots/ts_libs/dota";
import { add } from "bots/ts_libs/utils/native-operators";
import { GetLocationToLocationDistance } from "./utils";
import { BaseThreatLevel, GetBaseThreatLevel, GetDesignatedResponders, IsEnemyThreatNearOurBase } from "./responder_policy";
import { getGlobalGameState, getGlobalLocationState, getGlobalUnitState, GetHighGroundEdgeWaitPoint } from "./global_cache";

type DefendIntent =
    | { kind: "attack_unit"; target: Unit; once: boolean }
    | { kind: "attack_move"; location: Vector }
    | { kind: "move_to_location"; location: Vector };

interface DefendCandidate {
    source: string;
    priority: number;
    desire: number;
    expiresAt: number;
    intent: DefendIntent;
}

interface DefendTick {
    now: number;
    candidates: DefendCandidate[];
    resolved: boolean;
}

interface DefendArbiter {
    NewTick(now: number): DefendTick;
    Submit(tick: DefendTick, candidate: DefendCandidate): DefendCandidate;
    Resolve(tick: DefendTick, now: number): DefendCandidate | undefined;
    Execute(bot: Unit, candidate: DefendCandidate | undefined): boolean;
}

const ActionArbiter = dofile(GetScriptDirectory() + "/FunLib/action_arbiter") as DefendArbiter;

// Re-exporta para manter compatibilidade com os modos em Lua e outros arquivos TS
export { BaseThreatLevel, GetBaseThreatLevel, GetDesignatedResponders, IsEnemyThreatNearOurBase };

function dispatchDefendIntent(bot: Unit, source: string, priority: number, intent: DefendIntent): void {
    const tick = ActionArbiter.NewTick(DotaTime());
    ActionArbiter.Submit(tick, {
        source,
        priority,
        desire: bot.GetActiveModeDesire(),
        expiresAt: tick.now + 0.25,
        intent,
    });
    const winner = ActionArbiter.Resolve(tick, DotaTime());
    ActionArbiter.Execute(bot, winner);
}

Customize.ThinkLess = Customize.Enable ? Customize.ThinkLess : 1;

// == Tunables ==
const PING_DELTA = 5.0;
const SEARCH_RANGE_DEFAULT = 1600;
// const CLOSE_RANGE = 1200;
const MAX_DESIRE_CAP = 0.98;

// Base threat (Ancient defense)
const BASE_THREAT_RADIUS = 2600;
const BASE_THREAT_HOLD = 8.0; // 自定义：4→8 秒，给队友 TP/走路到场时间（防"人来不齐就散"）

// Perf: cache intervals (seconds)
const CACHE_ENEMY_AROUND_LOC_HZ = 0.35; // cache for weighted enemy scans around a location
const CACHE_LASTSEEN_WINDOW = 5.0; // seconds for hero last-seen proximity checks

// == State ==
const nTeam = GetTeam();
// Per-bot state stored on bot object to avoid cross-bot data races.
// Access via (bot as any)._defend.X — initialized in GetDefendDesireHelper.
interface DefendBotState {
    defendLoc: Vector;
    weAreStronger: boolean;
    nInRangeAlly: Unit[];
    nInRangeEnemy: Unit[];
    distanceToLane: Record<Lane, number>;
}
function getDefendState(bot: Unit): DefendBotState {
    if (!(bot as any)._defend) {
        (bot as any)._defend = {
            defendLoc: GetLaneFrontLocation(nTeam, Lane.Mid, 0),
            weAreStronger: false,
            nInRangeAlly: [],
            nInRangeEnemy: [],
            distanceToLane: { [Lane.Top]: 0, [Lane.Mid]: 0, [Lane.Bot]: 0 },
        };
    }
    return (bot as any)._defend;
}
let _threatLaneSticky: { lane: Lane; until: number } = { lane: Lane.Mid, until: -1 };

// sticky base-threat window
let baseThreatUntil = -1;

// Travel Boots defender coordination
let fTraveBootsDefendTime = 0;

// == Perf caches ==
type EnemyAroundLocCache = { t: number; count: number };
const _cacheEnemyAroundLoc: Record<string, EnemyAroundLocCache> = {};

// small utils (keep GC low)
function _q(v: Vector | null | undefined): string {
    return v ? `${math.floor(v.x / 200) * 200}:${math.floor(v.y / 200) * 200}` : "0:0";
}
function _keyLoc(v: Vector, r?: number) {
    return `${_q(v)}|${tostring(math.floor(r || 0))}`;
}

function _recentHeroCountNear(loc: Vector, r: number, window = CACHE_LASTSEEN_WINDOW): number {
    const gameState = getGlobalGameState();
    let cnt = 0;
    for (const id of GetTeamPlayers(gameState.enemyTeam)) {
        if (!IsHeroAlive(id)) continue;
        const info = GetHeroLastSeenInfo(id);
        // NOTE: TS index 0 → Lua index 1
        if (info && info[0] && info[0].time_since_seen <= window && GetLocationToLocationDistance(info[0].location, loc) <= r) {
            cnt += 1;
        }
    }
    return cnt;
}

// == Small helpers ==
function IsValidBuildingTarget(unit: Unit | null): unit is Unit {
    return unit !== null && unit.IsAlive() && unit.IsBuilding();
}
function IsBaseThreatActive(): boolean {
    return DotaTime() < (baseThreatUntil || -1);
}

// If any enemy units (weighted) are around location; cached
function WeightedEnemiesAroundLocation(vLoc: Vector, nRadius: number): number {
    const now = DotaTime();
    const key = _keyLoc(vLoc, nRadius);
    const c = _cacheEnemyAroundLoc[key];
    if (c && now - c.t <= CACHE_ENEMY_AROUND_LOC_HZ) return c.count;

    const unitState = getGlobalUnitState();
    let count = 0;
    for (const unit of unitState.enemies) {
        if (jmz.IsValid(unit) && GetUnitToLocationDistance(unit, vLoc) <= nRadius) {
            const name = unit.GetUnitName();
            if (jmz.IsValidHero(unit) && !jmz.IsSuspiciousIllusion(unit)) {
                count += jmz.IsCore(unit) ? 1 : 0.5;
            } else if (string.find(name, "upgraded_mega") !== null) {
                count += 0.6;
            } else if (string.find(name, "upgraded") !== null) {
                count += 0.4;
            } else if (string.find(name, "siege") !== null && string.find(name, "upgraded") === null) {
                count += 0.5;
            } else if (string.find(name, "warlock_golem") !== null || string.find(name, "lone_druid_bear") !== null) {
                count += 1;
            } else if (
                unit.IsCreep() ||
                unit.IsAncientCreep() ||
                unit.IsDominated() ||
                unit.HasModifier("modifier_chen_holy_persuasion") ||
                unit.HasModifier("modifier_dominated")
            ) {
                count += 0.2;
            }
        }
    }

    count = math.floor(count);
    _cacheEnemyAroundLoc[key] = { t: now, count };
    return count;
}

/**
 * Detecta qual lane um jogador humano do time está sinalizando como prioritária.
 * Retorna a Lane correspondente, ou null se não há sinal claro.
 *
 * Exportada porque também é usada em aba_push.ts.
 *
 * Fontes (por ordem de prioridade):
 *   1. Humano já está em modo de defesa de uma lane (DefendTowerTop/Mid/Bot)
 *   2. Humano deu um ping recente próximo a uma torre de lane
 */
export function GetHumanLanePressureLane(): Lane | null {
    const teamSize = GetTeamPlayers(nTeam).length;
    for (let i = 1; i <= teamSize; i++) {
        const member = GetTeamMember(i);
        if (!member || !jmz.IsValidHero(member)) continue;

        const pid = member.GetPlayerID();
        if (pid < 0 || IsPlayerBot(pid)) continue;
        if (!IsHeroAlive(pid)) continue;

        const mode = member.GetActiveMode();
        if (mode === BotMode.DefendTowerTop) return Lane.Top;
        if (mode === BotMode.DefendTowerMid) return Lane.Mid;
        if (mode === BotMode.DefendTowerBot) return Lane.Bot;
    }

    const [human, humanPing] = jmz.GetHumanPing();
    if (human && humanPing && DotaTime() > 0 && GameTime() < humanPing.time + 8.0) {
        const [isPinged, pingedLane] = jmz.IsPingCloseToValidTower(nTeam, humanPing, 1200, 8.0);
        if (isPinged) return pingedLane;
    }

    return null;
}


export function GetThreatenedLane(): Lane {
    const lanes: Lane[] = [Lane.Top, Lane.Mid, Lane.Bot];
    let bestLane = lanes[0];
    let bestScore = -1;
    const laneScores: Partial<Record<Lane, number>> = {};

    const ancient = GetAncient(nTeam);

    for (const ln of lanes) {
        const [bld, _urgent, tier] = GetFurthestBuildingOnLane(ln);
        const anchor = IsValidBuildingTarget(bld) && tier < 3 ? bld.GetLocation() : GetHighGroundEdgeWaitPoint(nTeam, ln);

        const enemyHeroCnt = _recentHeroCountNear(anchor, 1800);
        let score = enemyHeroCnt * 10;

        const hgEdge = GetHighGroundEdgeWaitPoint(nTeam, ln);
        const enemiesAtHGBuilding = jmz.GetLastSeenEnemiesNearLoc(hgEdge, 2000);
        const enemiesAtBase = (ancient !== null) ? jmz.GetLastSeenEnemiesNearLoc(ancient.GetLocation(), 2600) : [];

        // OHA FIX: Conta creeps atacando o Ancient (mega creeps)
        let creepsAtAncient = 0;
        if (ancient !== null && ancient.GetHealth() < ancient.GetMaxHealth()) {
            const nearAncient = jmz.GetEnemiesNearLoc(ancient.GetLocation(), 800);
            for (const u of nearAncient) {
                if (u.IsCreep() || u.IsAncientCreep()) creepsAtAncient++;
            }
        }

        const barracksForLane =
            ln === Lane.Top ? [GetBarracks(nTeam, Barracks.TopMelee), GetBarracks(nTeam, Barracks.TopRanged)] :
            ln === Lane.Mid ? [GetBarracks(nTeam, Barracks.MidMelee), GetBarracks(nTeam, Barracks.MidRanged)] :
            [GetBarracks(nTeam, Barracks.BotMelee), GetBarracks(nTeam, Barracks.BotRanged)];
        const enemiesAtBarracks = barracksForLane.reduce(
            (acc, b) => acc + (b ? jmz.GetLastSeenEnemiesNearLoc(b.GetLocation(), 1800).length : 0), 0);

        const t3 = ln === Lane.Top ? GetTower(nTeam, Tower.Top3) : ln === Lane.Mid ? GetTower(nTeam, Tower.Mid3) : GetTower(nTeam, Tower.Bot3);
        const enemiesAtT3 = (t3 && IsValidBuildingTarget(t3)) ? jmz.GetLastSeenEnemiesNearLoc(t3.GetLocation(), 1800).length : 0;

        // OHA FIX: (creepsAtAncient * 2) força a engine a escolher a lane com creeps no Ancient
        const threatCount = enemiesAtHGBuilding.length + enemiesAtBase.length + enemiesAtBarracks + enemiesAtT3 + (creepsAtAncient * 2);

        if (threatCount >= 1) {
            score = 999 + threatCount;
        }

        if (enemyHeroCnt === 0) {
            const creepEq = math.min(WeightedEnemiesAroundLocation(anchor, 1200) * 0.4, 0.9);
            score += creepEq;
        }

        if (ln === Lane.Mid && threatCount === 0) score *= 1.2;

        laneScores[ln] = score;
        if (score > bestScore) {
            bestScore = score;
            bestLane = ln;
        }
    }

    const now = DotaTime();
    if (now <= _threatLaneSticky.until) {
        const stickyScore = laneScores[_threatLaneSticky.lane] ?? -1;
        if (stickyScore === bestScore || bestScore < 999) {
            return _threatLaneSticky.lane;
        }
    }

    _threatLaneSticky = { lane: bestLane, until: now + 1.8 };
    return bestLane;
}

export function GetThreatenedBuilding(lane: Lane): Unit | null {
    const t3 = lane === Lane.Top
        ? GetTower(nTeam, Tower.Top3)
        : lane === Lane.Mid
            ? GetTower(nTeam, Tower.Mid3)
            : GetTower(nTeam, Tower.Bot3);
    const barracks = lane === Lane.Top
        ? [GetBarracks(nTeam, Barracks.TopMelee), GetBarracks(nTeam, Barracks.TopRanged)]
        : lane === Lane.Mid
            ? [GetBarracks(nTeam, Barracks.MidMelee), GetBarracks(nTeam, Barracks.MidRanged)]
            : [GetBarracks(nTeam, Barracks.BotMelee), GetBarracks(nTeam, Barracks.BotRanged)];
    const candidates = [t3, ...barracks];
    let bestBuilding: Unit | null = null;
    let bestEnemyCount = 0;

    for (const building of candidates) {
        if (!IsValidBuildingTarget(building)) continue;
        const enemyCount = jmz.GetLastSeenEnemiesNearLoc(building.GetLocation(), 1800).length;
        if (enemyCount > bestEnemyCount) {
            bestBuilding = building;
            bestEnemyCount = enemyCount;
        }
    }

    if (bestBuilding !== null) return bestBuilding;
    if (IsValidBuildingTarget(t3)) return t3;
    for (const building of barracks) {
        if (IsValidBuildingTarget(building)) return building;
    }

    const [furthestBuilding] = GetFurthestBuildingOnLane(lane);
    return IsValidBuildingTarget(furthestBuilding) ? furthestBuilding : null;
}

// Closest ally role among a list to given location
function GetClosestAllyPos(tPosList: number[], vLocation: Vector): number {
    let bestPos: number | null = null;
    let bestDist = math.huge;
    for (let i = 1; i <= 5; i++) {
        const m = GetTeamMember(i);
        if (jmz.IsValidHero(m)) {
            const p = jmz.GetPosition(m);
            for (let j = 1; j <= tPosList.length; j++) {
                if (p === tPosList[j]) {
                    const d = GetUnitToLocationDistance(m, vLocation);
                    if (d < bestDist) {
                        bestDist = d;
                        bestPos = p;
                    }
                }
            }
        }
    }
    return bestPos ?? tPosList[0];
}

// == Core building selection ==
// Returns: furthestBuilding, urgencyMultiplier, tier (1..4)
export function GetFurthestBuildingOnLane(lane: Lane): [Unit | any, number, number] {
    const cacheKey = `FurthestBuildingOnLane:${nTeam}:${lane ?? -1}`;
    const cachedVar = jmz.Utils.GetCachedVars(cacheKey, 1);
    if (cachedVar != null) {
        return cachedVar;
    }

    const res = GetFurthestBuildingOnLaneHelper(lane);
    jmz.Utils.SetCachedVars(cacheKey, res);
    return res;
}

// Returns: furthestBuilding, urgencyMultiplier, tier (1..4)
export function GetFurthestBuildingOnLaneHelper(lane: Lane): [Unit | any, number, number] {
    const team = nTeam;
    let b: Unit | null;

    function hpMul(u: Unit, lo: number, hi: number, mlo: number, mhi: number) {
        const nHealth = u.GetHealth() / u.GetMaxHealth();
        return RemapValClamped(nHealth, lo, hi, mlo, mhi);
    }

    if (lane === Lane.Top) {
        b = GetTower(team, Tower.Top1);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 0.5, 1), 1];
        b = GetTower(team, Tower.Top2);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 1.0, 2), 2];
        b = GetTower(team, Tower.Top3);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 1.5, 2), 3];
        b = GetBarracks(team, Barracks.TopMelee);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetBarracks(team, Barracks.TopRanged);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetTower(team, Tower.Base1);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetTower(team, Tower.Base2);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetAncient(team);
        if (IsValidBuildingTarget(b)) return [b, 3.0, 4];
    } else if (lane === Lane.Mid) {
        b = GetTower(team, Tower.Mid1);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 0.5, 1), 1];
        b = GetTower(team, Tower.Mid2);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 1.0, 2), 2];
        b = GetTower(team, Tower.Mid3);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 1.5, 2), 3];
        b = GetBarracks(team, Barracks.MidMelee);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetBarracks(team, Barracks.MidRanged);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetTower(team, Tower.Base1);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetTower(team, Tower.Base2);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetAncient(team);
        if (IsValidBuildingTarget(b)) return [b, 3.0, 4];
    } else {
        b = GetTower(team, Tower.Bot1);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 0.5, 1), 1];
        b = GetTower(team, Tower.Bot2);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 1.0, 2), 2];
        b = GetTower(team, Tower.Bot3);
        if (IsValidBuildingTarget(b)) return [b, hpMul(b, 0.25, 1, 1.5, 2), 3];
        b = GetBarracks(team, Barracks.BotMelee);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetBarracks(team, Barracks.BotRanged);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetTower(team, Tower.Base1);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetTower(team, Tower.Base2);
        if (IsValidBuildingTarget(b)) return [b, 2.5, 3];
        b = GetAncient(team);
        if (IsValidBuildingTarget(b)) return [b, 3.0, 4];
    }

    return [null as any, 1.0, 0];
}

// Travel Boots defender dedupe
function IsThereNoTeammateTravelBootsDefender(bot: Unit): boolean {
    const unitState = getGlobalUnitState();
    for (const m of unitState.teamMembers) {
        if (bot !== m && jmz.IsValidHero(m) && (m as any).travel_boots_defender === true) {
            return false;
        }
    }
    return true;
}

// Role-aware defend decision (cached)
export function ShouldDefend(bot: Unit, hBuilding: Unit | null, nRadius: number): boolean {
    if (!IsValidBuildingTarget(hBuilding)) return false;

    const gameState = getGlobalGameState();
    let enemyHeroNearby = 0;
    for (const id of GetTeamPlayers(gameState.enemyTeam)) {
        if (IsHeroAlive(id)) {
            const info = GetHeroLastSeenInfo(id);
            if (info != null) {
                const d = info[0]; // TS 0-index
                if (d != null && d.time_since_seen <= CACHE_LASTSEEN_WINDOW && GetUnitToLocationDistance(hBuilding, d.location) <= 1600) {
                    enemyHeroNearby = enemyHeroNearby + 1;
                }
            }
        }
    }

    const unitState = getGlobalUnitState();
    let creepWeights = 0;
    for (const unit of unitState.enemyCreeps) {
        if (jmz.IsValid(unit) && GetUnitToUnitDistance(hBuilding, unit) <= nRadius) {
            const name = unit.GetUnitName();
            if (string.find(name, "siege") !== null && string.find(name, "upgraded") === null) {
                creepWeights += 0.5;
            } else if (string.find(name, "upgraded_mega") !== null) {
                creepWeights += 0.6;
            } else if (string.find(name, "upgraded") !== null) {
                creepWeights += 0.4;
            } else if (string.find(name, "warlock_golem") !== null || string.find(name, "shadow_shaman_ward") !== null) {
                creepWeights += 1.0;
            } else if (string.find(name, "lone_druid_bear") !== null) {
                enemyHeroNearby = enemyHeroNearby + 1;
            } else if (
                unit.IsCreep() || unit.IsAncientCreep() || unit.IsDominated() ||
                unit.HasModifier("modifier_chen_holy_persuasion") ||
                unit.HasModifier("modifier_dominated")
            ) {
                creepWeights += 0.2;
            }
        }
    }

    const nNearby = enemyHeroNearby + math.floor(creepWeights);
    const pos = jmz.GetPosition(bot);

    // OHA FIX: Defesa de emergência contra creeps (mega creeps ou wave forte na base)
    const enemiesNearBuilding = jmz.GetEnemiesNearLoc(hBuilding.GetLocation(), 1200);
    let creepCount = 0;
    for (const u of enemiesNearBuilding) {
        if (u.IsCreep() || u.IsAncientCreep()) creepCount++;
    }

    const isAncient = hBuilding === GetAncient(nTeam);
    // Se houver 3+ creeps atacando uma torre, ou 1+ creep no Ancient, força a defesa.
    if ((isAncient && creepCount >= 1) || (!isAncient && creepCount >= 3)) {
        return true;
    }

    // OHA MOD: Base interna usa a política de respondedores designados.
    // Detecção é global e sensível (§3.1 do doc), mas a resposta é limitada (§4).
    // Isso impede que todos os 5 bots abandonem o push para defender 1 herói.
    const threatLevel = GetBaseThreatLevel();
    if (threatLevel >= 2) {
        const responders = GetDesignatedResponders(threatLevel, hBuilding);
        if (responders.indexOf(bot.GetPlayerID()) !== -1) {
            return true; // Este bot é o designado para responder.
        }
        // Se não é o designado, ele ignora a ameaça (continua push/farm).
        if (responders.length > 0) {
            return false;
        }
    }

    let result = false;
    if (nNearby === 1) {
        if (pos === 2 || pos === GetClosestAllyPos([4, 5], hBuilding.GetLocation())) result = true;
    } else if (nNearby === 2) {
        if (pos === 2 || pos === 3 || pos === GetClosestAllyPos([4, 5], hBuilding.GetLocation()) || (pos === 1 && GetUnitToUnitDistance(bot, hBuilding) <= 3200)) result = true;
    } else if (nNearby === 3) {
        if (pos === 2 || pos === 3 || pos === 4 || pos === 5 || (pos === 1 && GetUnitToUnitDistance(bot, hBuilding) <= 3200)) result = true;
    } else if (nNearby >= 4) {
        result = true;
    }

    // Escalação Travel Boots / Tinker
    if (!result) {
        if (DotaTime() - fTraveBootsDefendTime >= 20.0) {
            (bot as any).travel_boots_defender = false;
        }

        // OHA FIX: Não tentar TP se já estiver engajado em combate na lane atual.
        const isEngaged = bot.WasRecentlyDamagedByAnyHero(2.0) || bot.GetNearbyHeroes(800, true, BotMode.None).length > 0;

        if (!isEngaged) {
            if (
                bot.GetUnitName() === "npc_dota_hero_tinker" &&
                bot.GetLevel() >= 6 &&
                jmz.CanCastAbility(bot.GetAbilityByName("tinker_keen_teleport")) &&
                IsThereNoTeammateTravelBootsDefender(bot)
            ) {
                (bot as any).travel_boots_defender = true;
                fTraveBootsDefendTime = DotaTime();
                result = true;
            } else {
                const boots = jmz.GetItem2(bot, "item_travel_boots") || jmz.GetItem2(bot, "item_travel_boots_2");
                if (jmz.CanCastAbility(boots) && IsThereNoTeammateTravelBootsDefender(bot)) {
                    (bot as any).travel_boots_defender = true;
                    fTraveBootsDefendTime = DotaTime();
                    result = true;
                }
            }
        }

        if (!result && pos === GetClosestAllyPos([2, 3], hBuilding.GetLocation())) {
            result = true;
        }
    }

    // Under-fire: NÃO bloquear quando estamos defendendo base interna.
    const underFire = bot.WasRecentlyDamagedByAnyHero(5);
    // Como já tratamos os prédios internos no início da função com early-return,
    // se chegou aqui é porque é um T1/T2 (estrutura externa).
    if (underFire && result) {
        const closestPos = GetClosestAllyPos([2, 3, 4, 5], hBuilding.GetLocation());
        if (jmz.GetPosition(bot) !== closestPos) {
            return false;
        }
    }

    return result;
}

// Ping teammates to defend (rate-limited; role-aware)
function ConsiderPingedDefend(bot: Unit, lane: Lane, desire: number, building: Unit | null, tier: number, nEffAllies: number, nEnemies: number) {
    const gameState = getGlobalGameState();
    if (gameState.isLaningPhase || gameState.aliveAllyCount === 0) return;
    if (!IsValidBuildingTarget(building)) return;

    const baseThreatLevel = GetBaseThreatLevel();
    const isBaseThreat = baseThreatLevel >= 2;

    // Em ameaça de base, pingar SEMPRE (mesmo tier baixo / desire baixo).
    if (!isBaseThreat) {
        if (tier < 2 || desire <= 0.5) return;
        if (!ShouldDefend(bot, building, 1600)) return;
    }

    (jmz.Utils as any)["GameStates"] = (jmz.Utils as any)["GameStates"] || {};
    (jmz.Utils as any)["GameStates"]["defendPings"] = (jmz.Utils as any)["GameStates"]["defendPings"] || { pingedTime: GameTime() };
    const defendPings = (jmz.Utils as any)["GameStates"]["defendPings"];

    // Em ameaça de base: relaxa "temos números" (mas não spamma se já estamos em maioria folgada).
    const haveNumbers = isBaseThreat ? nEffAllies >= nEnemies + 2 : nEffAllies >= nEnemies;
    if (nEffAllies >= 1 && haveNumbers) return;
    if (GameTime() - defendPings.pingedTime <= (isBaseThreat ? 3.0 : 6.0)) return;

    const saferLoc = add(jmz.AdjustLocationWithOffsetTowardsFountain(building.GetLocation(), 850), RandomVector(50));
    const retreaters = jmz.GetRetreatingAlliesNearLoc(saferLoc, 1600);
    if (retreaters.length === 0 || isBaseThreat) {
        bot.ActionImmediate_Chat(Localization.Get("say_come_def"), false);
        bot.ActionImmediate_Ping(saferLoc.x, saferLoc.y, false);
        defendPings.pingedTime = GameTime();
        defendPings.lane = lane;
    }
}

// --- Panic hint: lane-gated floor without early returns ---
type PanicHint = { active: boolean; floor: number; forceLoc?: Vector };

export function GetDefendDesire(bot: Unit, lane: Lane): BotModeDesire {
    // 0) quick invalid checks
    if (bot.IsInvulnerable() || !bot.IsHero() || !bot.IsAlive() || !bot.GetUnitName().includes("hero") || bot.IsIllusion()) {
        return BotModeDesire.None;
    }

    // (pre) compute dynamic TTL and include threatened lane in key when base/HG pressure is present
    // const baseThreatNow = IsBaseThreatActive();
    // const enemiesOnHGNow = jmz.Utils.CountEnemyHeroesOnHighGround(nTeam);
    // const threatenedLaneNow = baseThreatNow || enemiesOnHGNow >= 1 ? GetThreatenedLane() : lane;

    // const cacheTTL = baseThreatNow || enemiesOnHGNow >= 1 ? 0.2 : 0.6;
    // const cacheKey = `DefendDesire:${bot.GetPlayerID()}:${lane ?? -1}:${threatenedLaneNow}`;

    // const cachedVar = jmz.Utils.GetCachedVars(cacheKey, cacheTTL);
    // if (cachedVar != null) {
    //     (bot as any).defendDesire = cachedVar;
    //     return cachedVar;
    // }

    // 2) compute and publish
    const res = GetDefendDesireHelper(bot, lane);
    // jmz.Utils.SetCachedVars(cacheKey, res);
    (bot as any).defendDesire = res;
    return res;
}

export function GetDefendDesireHelper(bot: Unit, lane: Lane): BotModeDesire {
    const committedLane = (bot as any)._defendCommitLane as Lane | undefined;
    const commitUntil = (bot as any)._defendCommitUntil as number | undefined;
    if (committedLane !== undefined && commitUntil !== undefined && DotaTime() < commitUntil) {
        const currentThreatLevel = GetBaseThreatLevel();
        const currentThreatLane = currentThreatLevel >= BaseThreatLevel.Inner ? GetThreatenedLane() : committedLane;
        const humanPressureLane = GetHumanLanePressureLane();
        if (currentThreatLane !== committedLane || (humanPressureLane !== null && humanPressureLane !== committedLane)) {
            (bot as any)._defendCommitLane = undefined;
            (bot as any)._defendCommitUntil = undefined;
        } else {
            return lane === committedLane ? BotModeDesire.High : BotModeDesire.VeryLow;
        }
    } else if (committedLane !== undefined) {
        (bot as any)._defendCommitLane = undefined;
        (bot as any)._defendCommitUntil = undefined;
    }

    if ((bot as any).laneToDefend == null) (bot as any).laneToDefend = lane;
    if ((bot as any).DefendLaneDesire == null) (bot as any).DefendLaneDesire = [0, 0, 0];

    const gameState = getGlobalGameState();
    const locationState = getGlobalLocationState();
    const unitState = getGlobalUnitState();

    const team = gameState.team;
    const ancient = gameState.ourAncient;

    // Indicador unificado 0..3 (fonte de verdade)
    const baseThreatLevel = GetBaseThreatLevel();
    const baseThreatActiveNow = baseThreatLevel >= 2;
    const baseThreatSevere = baseThreatLevel >= 3;

    const ds = getDefendState(bot);
    ds.defendLoc = locationState.laneFronts[lane];
    const distanceToDefendLoc = GetUnitToLocationDistance(bot, ds.defendLoc);

    // ---- Level gating (relaxado sob ameaça de base) ----
    const botLevel = bot.GetLevel();
    if (!baseThreatActiveNow && bot.GetAssignedLane() !== lane && distanceToDefendLoc > 3000) {
        const posNow = jmz.GetPosition(bot);
        if (
            (posNow === 1 && botLevel < 6) ||
            (posNow === 2 && botLevel < 6) ||
            (posNow === 3 && botLevel < 5) ||
            (posNow === 4 && botLevel < 4) ||
            (posNow === 5 && botLevel < 4)
        ) {
            return BotModeDesire.None;
        }
    }
    if (botLevel < 3 && !baseThreatActiveNow) return BotModeDesire.None;

    // ---- Cap de luta próxima (só quando a base NÃO está ameaçada) ----
    if (!baseThreatActiveNow) {
        const closeEnemiesDefend = jmz.GetEnemiesNearLoc(bot.GetLocation(), 900);
        const closeAlliesDefend = jmz.GetAlliesNearLoc(bot.GetLocation(), 900);
        if (closeEnemiesDefend.length > 0 && closeAlliesDefend.length >= closeEnemiesDefend.length) {
            return math.min(0.3, BotModeDesire.Moderate) as BotModeDesire;
        }
    }

    // ---- Override "time está pushando" (SÓ quando a base está segura) ----
    if (!baseThreatActiveNow) {
        const forceGroupPushLevel = math.max(1, math.min(3, (Customize as any).Force_Group_Push_Level || 1));
        const pushGroupThreshold = 4 - forceGroupPushLevel;
        let teamIsPushing = false;
        for (let i = 1; i <= GetTeamPlayers(nTeam).length; i++) {
            const member = GetTeamMember(i);
            if (member && member !== bot && member.IsAlive()) {
                const mode = member.GetActiveMode();
                if (mode === BotMode.PushTowerTop || mode === BotMode.PushTowerMid || mode === BotMode.PushTowerBot) {
                    const alliesNear = jmz.GetAlliesNearLoc(member.GetLocation(), 1600);
                    if (alliesNear.length >= pushGroupThreshold) { teamIsPushing = true; break; }
                }
            }
        }
        if (teamIsPushing) return BotModeDesire.VeryLow;
    }

    const recentlyHit = bot.WasRecentlyDamagedByAnyHero(5) || bot.WasRecentlyDamagedByTower(5);

    // ---- Lane gating ----
    const humanPressureLane = GetHumanLanePressureLane();
    const threatenedLane = baseThreatActiveNow
        ? GetThreatenedLane()
        : (humanPressureLane !== null ? humanPressureLane : GetThreatenedLane());
    const threatenedBuilding = baseThreatActiveNow ? GetThreatenedBuilding(threatenedLane) : null;

    if (baseThreatActiveNow && lane !== threatenedLane) {
        const responders = GetDesignatedResponders(baseThreatLevel, threatenedBuilding);
        if (responders.indexOf(bot.GetPlayerID()) !== -1) {
            return BotModeDesire.VeryLow;
        }
    }

    // ---- Panic floor ----
    let panic: PanicHint = { active: false, floor: 0 };
    if (humanPressureLane !== null && lane === humanPressureLane) {
        panic = { active: true, floor: 0.9, forceLoc: GetLaneFrontLocation(nTeam, lane, -250) };
    }

    if (baseThreatActiveNow) {
        const responders = GetDesignatedResponders(baseThreatLevel, threatenedBuilding);
        if (responders.indexOf(bot.GetPlayerID()) !== -1) {
            baseThreatUntil = DotaTime() + BASE_THREAT_HOLD;
            const panicFloor = baseThreatSevere ? 0.97 : 0.9;
            const forceLoc = ancient
                ? jmz.AdjustLocationWithOffsetTowardsFountain(ancient.GetLocation(), 300)
                : ds.defendLoc;
            panic = { active: true, floor: panicFloor, forceLoc };
            (bot as any).laneToDefend = lane;

            // Estende hold se aliados estão TPando pra lane ameaçada
            const enemyTeamIds = GetTeamPlayers(gameState.enemyTeam);
            const threatenedLaneLoc = threatenedLane === Lane.Top
                ? GetLaneFrontLocation(nTeam, Lane.Top, 0)
                : threatenedLane === Lane.Bot
                    ? GetLaneFrontLocation(nTeam, Lane.Bot, 0)
                    : GetLaneFrontLocation(nTeam, Lane.Mid, 0);
            const incoming = GetIncomingTeleports().filter(tp => {
                if (!tp) return false;
                const isEnemy = enemyTeamIds.some(id => id === tp.playerid);
                return !isEnemy && jmz.GetDistance(tp.location, threatenedLaneLoc) <= 3000;
            });
            if (incoming.length >= 1) baseThreatUntil = DotaTime() + BASE_THREAT_HOLD + 4;
        }
    }

    // Sticky (creeps mantendo)
    if (ancient) {
        const heroesNearAncient = jmz.Utils.CountEnemyHeroesNear(ancient.GetLocation(), BASE_THREAT_RADIUS);
        if (heroesNearAncient >= 1) {
            baseThreatUntil = DotaTime() + BASE_THREAT_HOLD;
        } else if (IsBaseThreatActive()) {
            const creepWeight = WeightedEnemiesAroundLocation(ancient.GetLocation(), BASE_THREAT_RADIUS);
            if (creepWeight >= 2) baseThreatUntil = DotaTime() + 1.5;
        }
    }

    // ---- Anchor ----
    if (panic.active && panic.forceLoc) {
        ds.defendLoc = panic.forceLoc;
    } else if (IsBaseThreatActive() && ancient) {
        ds.defendLoc = jmz.AdjustLocationWithOffsetTowardsFountain(ancient.GetLocation(), 300);
    } else if (jmz.Utils.GetLocationToLocationDistance(gameState.teamFountainTpPoint, ds.defendLoc) < 3000) {
        const enemyLaneFront = locationState.enemyLaneFronts[lane];
        const eNear = jmz.GetLastSeenEnemiesNearLoc(enemyLaneFront, 1600);
        const aNear = jmz.GetAlliesNearLoc(enemyLaneFront, 1600);
        if (GetUnitToLocationDistance(bot, enemyLaneFront) > bot.GetAttackRange() && eNear.length <= aNear.length + 1) {
            ds.defendLoc = enemyLaneFront;
        }
    }

    ds.distanceToLane[lane] = GetUnitToLocationDistance(bot, ds.defendLoc);
    ds.nInRangeAlly = jmz.GetNearbyHeroes(bot, 1600, false, BotMode.None);
    ds.nInRangeEnemy = jmz.GetLastSeenEnemiesNearLoc(bot.GetLocation(), 1600);
    ds.weAreStronger = jmz.WeAreStronger(bot, 2500);

    // ---- Bail-outs (SÓ quando a base está segura) ----
    if (!baseThreatActiveNow) {
        const pos = jmz.GetPosition(bot);
        const bMyLane = bot.GetAssignedLane() === lane;
        const enemiesAtAncient = ancient ? jmz.Utils.CountEnemyHeroesNear(ancient.GetLocation(), 2200) : 0;

        if (ds.nInRangeEnemy.length > 0) return BotModeDesire.VeryLow;
        if (!bMyLane && pos === 1 && gameState.isLaningPhase) return BotModeDesire.VeryLow;
        if (jmz.IsDoingRoshan(bot) && jmz.GetAlliesNearLoc(jmz.GetCurrentRoshanLocation(), 2800).length >= 3) return BotModeDesire.VeryLow;
        if (
            jmz.IsDoingTormentor(bot) &&
            (jmz.GetAlliesNearLoc(jmz.GetTormentorLocation(team), 1600).length >= 2 ||
                jmz.GetAlliesNearLoc(jmz.GetTormentorWaitingLocation(team), 2500).length >= 2) &&
            enemiesAtAncient === 0
        ) {
            return BotModeDesire.VeryLow;
        }
    }

    // ---- Human ping floor ----
    let pingFloor = 0;
    const [human, humanPing] = jmz.GetHumanPing();
    if (human && humanPing && humanPing.normal_ping && DotaTime() > 0) {
        const [isPinged, pingedLane] = jmz.IsPingCloseToValidTower(gameState.team, humanPing, 800, 5.0);
        if (isPinged && lane === pingedLane && GameTime() < humanPing.time + PING_DELTA) {
            (bot as any).laneToDefend = lane;
            pingFloor = 0.95;
        }
    }

    const [furthestBuilding, urgentMul, buildingTier] = GetFurthestBuildingOnLane(lane);
    if (!IsValidBuildingTarget(furthestBuilding)) return BotModeDesire.None;

    const buildingToDefend = baseThreatActiveNow && lane === threatenedLane && threatenedBuilding !== null
        ? threatenedBuilding
        : furthestBuilding;
    const shouldDef = ShouldDefend(bot, buildingToDefend, 1600);
    const isBaseBuilding = buildingTier >= 3;
    const creepsNearBase = isBaseBuilding && unitState.enemyCreeps.some(u => jmz.IsValid(u) && GetUnitToUnitDistance(furthestBuilding, u) <= 1200);

    if (!shouldDef && !baseThreatActiveNow) {
        const dist = ds.distanceToLane[lane];
        const tp = jmz.Utils.GetItemFromFullInventory(bot, "item_tpscroll");
        const nearEnemiesAtBuilding = jmz.GetLastSeenEnemiesNearLoc(furthestBuilding.GetLocation(), 1200);
        const buildingUnderAttack = furthestBuilding.GetHealth() < furthestBuilding.GetMaxHealth();
        if (
            (!jmz.CanCastAbility(tp) && dist && dist > 4000 && nearEnemiesAtBuilding.length === 0 && !buildingUnderAttack) ||
            (nearEnemiesAtBuilding.length === 0 && (!isBaseBuilding || !creepsNearBase) && !buildingUnderAttack && jmz.GetAlliesNearLoc(furthestBuilding.GetLocation(), 1600).length >= 1)
        ) {
            return BotModeDesire.VeryLow;
        }
    }

    let nDefendDesire = GetDefendLaneDesire(lane);

    const hub = furthestBuilding.GetLocation();
    const lEnemies = jmz.GetLastSeenEnemiesNearLoc(hub, 2500);
    const nDefendAllies = jmz.GetAlliesNearLoc(hub, 2500);
    const nEffAllies = nDefendAllies.length + jmz.Utils.GetAllyIdsInTpToLocation(hub, 2500).length;
    const buildingDamaged = furthestBuilding.GetHealth() < furthestBuilding.GetMaxHealth();

    // Bail-outs por "inimigos ausentes" / "já temos gente" — só quando a base está segura.
    if (!baseThreatActiveNow) {
        if (lEnemies.length === 0 && (!isBaseBuilding || !creepsNearBase) && !buildingDamaged && (jmz.GetAlliesNearLoc(hub, 1600).length >= 2 || jmz.IsCore(bot))) {
            return BotModeDesire.VeryLow;
        }
        if (lEnemies.length === 1 && !buildingDamaged && (nEffAllies > lEnemies.length || (jmz.GetAlliesNearLoc(hub, 1600).length >= 2 && jmz.GetAverageLevel(false) >= jmz.GetAverageLevel(true)))) {
            return BotModeDesire.VeryLow;
        }
    }

    // Cap / floor
    const capBoost = (shouldDef || baseThreatActiveNow) ? 0.1 : 0.0;
    let maxDesire = (buildingTier >= 3 && nEffAllies >= lEnemies.length ? 1.0 : MAX_DESIRE_CAP) + capBoost;
    maxDesire = math.min(maxDesire, 1.0);
    const baseFloor = (shouldDef || baseThreatActiveNow) ? BotActionDesire.Low : BotActionDesire.VeryLow;

    nDefendDesire = RemapValClamped(jmz.GetHP(bot), 0.75, 0.2, RemapValClamped(nDefendDesire * urgentMul, 0, 1, baseFloor, maxDesire), BotActionDesire.Low);

    // Cautela se em desvantagem perto do destino (só fora de ameaça de base)
    {
        const dist = ds.distanceToLane[lane];
        if (!baseThreatActiveNow && dist && dist < 1600 && ds.nInRangeEnemy.length > ds.nInRangeAlly.length && !ds.weAreStronger) {
            nDefendDesire = RemapValClamped(nDefendDesire, 0, 1, BotActionDesire.VeryLow, BotActionDesire.High);
        }
    }

    // Não abandonar defesa por chase de low-HP — OHA MOD: gating adicional
    // quando a base está sob ameaça real. Antes, ver um alvo low-HP perto
    // derrubava o desejo para 40%, e o bot saía da defesa no meio do cerco.
    if (!baseThreatActiveNow) {
        const botTarget = jmz.GetProperTarget(bot);
        if (jmz.IsValidHero(botTarget) && jmz.GetHP(botTarget) < 0.6 && jmz.GetHP(bot) > jmz.GetHP(botTarget) && GetUnitToUnitDistance(bot, botTarget) < 1500) {
            nDefendDesire = nDefendDesire * 0.4;
        }
    }

    // Sanidade TP/distância — pula decay quando a base está ameaçada
    if (!baseThreatActiveNow) {
        const tp = jmz.Utils.GetItemFromFullInventory(bot, "item_tpscroll");
        const dist = ds.distanceToLane[lane];
        if (!jmz.CanCastAbility(tp) && dist && dist > 4000) {
            const nearEnemies = jmz.GetLastSeenEnemiesNearLoc(furthestBuilding.GetLocation(), 1200);
            if (nearEnemies.length === 0 || bot.WasRecentlyDamagedByAnyHero(2)) nDefendDesire = nDefendDesire * 0.5;
            nDefendDesire = RemapValClamped(dist / 4000, 0, 2, nDefendDesire, BotActionDesire.VeryLow);
        }
    }

    // Não sacrificar corpo em T1/T2 condenado — nunca pula T3/rax/Ancient
    if (!baseThreatActiveNow && furthestBuilding !== ancient) {
        const hp = jmz.GetHP(furthestBuilding);
        if ((buildingTier === 1 && hp <= 0.15) || (buildingTier === 2 && hp <= 0.1)) {
            return BotModeDesire.None;
        }
    }

    // Pisos após TODOS os dampeners
    if (panic.active) nDefendDesire = math.max(nDefendDesire, panic.floor);
    if (pingFloor > 0) nDefendDesire = math.max(nDefendDesire, pingFloor);
    // OHA MOD: só aplica o piso de base a bots que ShouldDefend confirmou.
    // Sem esse gate, todos os 5 recebiam 0.97 e abandonavam push mesmo
    // quando apenas 1 deveria voltar.
    if (baseThreatActiveNow && shouldDef) {
        nDefendDesire = math.max(nDefendDesire, baseThreatSevere ? 0.97 : 0.9);
    }

    ConsiderPingedDefend(bot, lane, nDefendDesire, furthestBuilding, buildingTier, nEffAllies, lEnemies.length);

    if (recentlyHit && !baseThreatActiveNow) {
        nDefendDesire = nDefendDesire * 0.4;
        if (ds.nInRangeEnemy.length >= ds.nInRangeAlly.length && !ds.weAreStronger) {
            nDefendDesire = math.min(nDefendDesire, BotActionDesire.Low);
        }
    }

    if (nDefendDesire > 0.7) {
        (jmz.Utils as any).GameStates = (jmz.Utils as any).GameStates || {};
        (jmz.Utils as any).GameStates["recentDefendTime"] = DotaTime();
        (bot as any).laneToDefend = lane;
    }

    return nDefendDesire as BotModeDesire;
}

export function DefendThink(bot: Unit, lane: Lane) {
    const now = DotaTime();

    const activeMode = bot.GetActiveMode();
    const isDefendMode = activeMode === BotMode.DefendTowerTop || activeMode === BotMode.DefendTowerMid || activeMode === BotMode.DefendTowerBot;
    const justEnteredDefend = isDefendMode && (bot as any)._lastActiveMode !== activeMode;
    (bot as any)._lastActiveMode = activeMode;

    const bWasTeleportingNow = bot.HasModifier("modifier_teleporting");
    if (bWasTeleportingNow) {
        (bot as any)._teleportingLastSeen = DotaTime();
    }
    const bJustFinishedTp =
        !bWasTeleportingNow &&
        (bot as any)._teleportingLastSeen != null &&
        DotaTime() - (bot as any)._teleportingLastSeen < 1.0;

    if (justEnteredDefend || bJustFinishedTp) {
        if (jmz.IsBotBusyChannelingOrStunned(bot)) return;
    } else {
        if (jmz.CanNotUseAction(bot)) return;
        if (jmz.Utils.IsBotThinkingMeaningfulAction(bot, Customize.ThinkLess, "defend")) return;
    }

    // ---- EMERGÊNCIA: base sob ameaça real ----
    {
        const baseThreat = GetBaseThreatLevel();
        if (baseThreat >= 2) {
            const anc = GetAncient(nTeam);
            // OHA FIX: Verifica se o Ancient está sob ataque
            const ancUnderAttack = anc && anc.GetHealth() < anc.GetMaxHealth();

            const targetLane = GetThreatenedLane();
            const threatenedBuilding = GetThreatenedBuilding(targetLane);
            let targetLoc = null;
            // OHA FIX: Se o Ancient está atacado, o TP deve ir para o Ancient, não para a T3/Rax
            if (ancUnderAttack && anc) {
                targetLoc = anc.GetLocation();
            } else {
                targetLoc = IsValidBuildingTarget(threatenedBuilding) ? threatenedBuilding.GetLocation() : null;
            }

            if (targetLoc) {
                const distToTarget = GetUnitToLocationDistance(bot, targetLoc);
                if (distToTarget > 2000) {
                    const dest = add(jmz.AdjustLocationWithOffsetTowardsFountain(targetLoc, 250), jmz.RandomForwardVector(150));
                    const tp = jmz.GetItem2(bot, "item_tpscroll");
                    (bot as any)._defendCommitLane = targetLane;
                    (bot as any)._defendCommitUntil = DotaTime() + BASE_THREAT_HOLD;
                    (bot as any).laneToDefend = targetLane;
                    if (jmz.CanCastAbility(tp)) {
                        bot.Action_UseAbilityOnLocation(tp, dest);
                        return;
                    }
                    dispatchDefendIntent(bot, "defend.base-threat-position", 100, {
                        kind: "move_to_location",
                        location: dest,
                    });
                    return;
                }
            }
        }
    }

    const botLocation = bot.GetLocation();
    const pathCacheKey = `pathEnemies_${bot.GetPlayerID()}_${Math.floor(now * 2)}`;
    let pathEnemies: Unit[];
    if (!(bot as any)[pathCacheKey]) {
        pathEnemies = jmz.GetLastSeenEnemiesNearLoc(botLocation, 1600);
        (bot as any)[pathCacheKey] = pathEnemies;
        Object.keys(bot).forEach(key => {
            if (key.startsWith("pathEnemies_") && key !== pathCacheKey) {
                delete (bot as any)[key];
            }
        });
    } else {
        pathEnemies = (bot as any)[pathCacheKey];
    }

    const ds = getDefendState(bot);

    const inBaseThreatNow = IsBaseThreatActive();
    if (!inBaseThreatNow && bot.WasRecentlyDamagedByAnyHero(5) && pathEnemies.length > ds.nInRangeEnemy.length) {
        const safe = jmz.AdjustLocationWithOffsetTowardsFountain(bot.GetLocation(), 700);
        dispatchDefendIntent(bot, "defend.recent-damage-retreat", 95, {
            kind: "move_to_location",
            location: add(safe, jmz.RandomForwardVector(120)),
        });
        return;
    }

    // ---- Defesa ativa da base ----
    if (inBaseThreatNow) {
        const anc = GetAncient(nTeam);
        const ancUnderAttack = anc && anc.GetHealth() < anc.GetMaxHealth();

        const targetLane = GetThreatenedLane();
        const threatenedBuilding = GetThreatenedBuilding(targetLane);
        let threatAnchor;
        if (ancUnderAttack && anc) {
            threatAnchor = anc.GetLocation();
        } else {
            threatAnchor = IsValidBuildingTarget(threatenedBuilding)
                ? threatenedBuilding.GetLocation()
                : GetLaneFrontLocation(nTeam, targetLane, 0);
        }

        // OHA FIX: Agressão Defensiva (Coordenação de Reforço)
        // Se temos mais aliados que inimigos por perto, ou se somos mais fortes, engajamos letalmente.
        const localAllies = jmz.GetAlliesNearLoc(bot.GetLocation(), 1600);
        const localEnemies = jmz.GetEnemiesNearLoc(bot.GetLocation(), 1600);

        if (localAllies.length >= localEnemies.length || jmz.WeAreStronger(bot, 1600)) {
            const liveEnemies = bot.GetNearbyHeroes(1600, true, BotMode.None);
            for (const e of liveEnemies) {
                if (!jmz.IsValidHero(e) || jmz.IsSuspiciousIllusion(e)) continue;

                // Seta o alvo explicitamente para as SkillsComplement (ex: Blink do Axe) agirem
                bot.SetTarget(e);

                if (jmz.IsInRange(bot, e, bot.GetAttackRange() + 250)) {
                    dispatchDefendIntent(bot, "defend.base-threat-attack", 90, {
                        kind: "attack_unit",
                        target: e,
                        once: true,
                    });
                    return;
                }
                // Se estiver a até 1200 de distância, avança para cima (permite a iniciação)
                if (GetUnitToUnitDistance(bot, e) < 1200) {
                    dispatchDefendIntent(bot, "defend.base-threat-approach", 80, {
                        kind: "move_to_location",
                        location: e.GetLocation(),
                    });
                    return;
                }
            }
        }

        // 2) Sem herói vivo visível ou sem vantagem: usar last-seen
        const seenEnemies = jmz.GetLastSeenEnemiesNearLoc(threatAnchor, 1600);
        if (seenEnemies.length > 0) {
            dispatchDefendIntent(bot, "defend.base-threat-anchor", 75, {
                kind: "move_to_location",
                location: add(threatAnchor, jmz.RandomForwardVector(200)),
            });
            return;
        }

        // 3) Ficar no prédio ameaçado
        const distToAnchor = GetUnitToLocationDistance(bot, threatAnchor);
        if (distToAnchor > 400) {
            dispatchDefendIntent(bot, "defend.base-threat-hold", 70, {
                kind: "move_to_location",
                location: add(threatAnchor, jmz.RandomForwardVector(200)),
            });
            return;
        }
        dispatchDefendIntent(bot, "defend.base-threat-attack-move", 70, {
            kind: "attack_move",
            location: add(threatAnchor, jmz.RandomForwardVector(300)),
        });
        return;
    }

    // Normal defend movement
    const attackRange = bot.GetAttackRange();
    const nSearchRange = (attackRange < 900 && 900) || math.min(attackRange, SEARCH_RANGE_DEFAULT);
    if (!ds.defendLoc) ds.defendLoc = GetLaneFrontLocation(nTeam, lane, 0);

    const [bld, _, buildingTier] = GetFurthestBuildingOnLane(lane);
    let hub = ds.defendLoc;
    if (IsValidBuildingTarget(bld)) hub = bld.GetLocation();
    if (!hub) hub = GetLaneFrontLocation(nTeam, lane, 0);

    // OHA FIX: Verifica se o bot está vivo antes de calcular vetores
    if (!bot.IsAlive()) return;

    const localAllies = jmz.GetAlliesNearLoc(bot.GetLocation(), 1600);
    const localEnemies = jmz.GetEnemiesNearLoc(bot.GetLocation(), 1600);

    if (localEnemies.length > localAllies.length && !jmz.WeAreStronger(bot, 1600)) {
        const retreatLoc = jmz.AdjustLocationWithOffsetTowardsFountain(bot.GetLocation(), 600);
        // OHA FIX: Garante que o vetor calculado é válido
        if (retreatLoc !== null && !isNaN(retreatLoc.x)) {
            dispatchDefendIntent(bot, "defend.outnumbered-retreat", 95, {
                kind: "move_to_location",
                location: add(retreatLoc, jmz.RandomForwardVector(100)),
            });
        }
        return;
    }

    if (buildingTier >= 3) {
        const edgeInside = GetHighGroundEdgeWaitPoint(nTeam, lane);
        const enemyAtHG = jmz.Utils.CountEnemyHeroesOnHighGround(nTeam);
        const nearEdgeEnemies = jmz.GetLastSeenEnemiesNearLoc(edgeInside, 1200);
        const nearEdgeAllies = jmz.GetAlliesNearLoc(edgeInside, 1400);

        if (enemyAtHG === 0 && nearEdgeEnemies.length > 0 && nearEdgeAllies.length >= nearEdgeEnemies.length + 1) {
            dispatchDefendIntent(bot, "defend.high-ground-attack-move", 75, {
                kind: "attack_move",
                location: add(edgeInside, jmz.RandomForwardVector(120)),
            });
        } else {
            const deeper = jmz.AdjustLocationWithOffsetTowardsFountain(edgeInside, 200);
            dispatchDefendIntent(bot, "defend.high-ground-hold", 70, {
                kind: "attack_move",
                location: add(deeper, jmz.RandomForwardVector(120)),
            });
        }
        return;
    }

    const enemiesAtHub = jmz.GetEnemiesNearLoc(hub, SEARCH_RANGE_DEFAULT);
    if (jmz.IsValidHero(enemiesAtHub[0]) && jmz.IsInRange(bot, enemiesAtHub[0], nSearchRange)) {
        dispatchDefendIntent(bot, "defend.attack-enemy-at-hub", 90, {
            kind: "attack_unit",
            target: enemiesAtHub[0],
            once: true,
        });
        return;
    }

    const nEnemyHeroes = bot.GetNearbyHeroes(SEARCH_RANGE_DEFAULT, true, BotMode.None);
    if (jmz.IsValidHero(nEnemyHeroes[0]) && jmz.IsInRange(bot, nEnemyHeroes[0], nSearchRange)) {
        dispatchDefendIntent(bot, "defend.attack-nearby-enemy", 90, {
            kind: "attack_unit",
            target: nEnemyHeroes[0],
            once: true,
        });
        return;
    }

    if (jmz.IsValidHero(nEnemyHeroes[0])) {
        const heroDist = GetUnitToUnitDistance(bot, nEnemyHeroes[0]);
        if (heroDist > nSearchRange && (ds.weAreStronger || ds.nInRangeAlly.length >= ds.nInRangeEnemy.length)) {
            dispatchDefendIntent(bot, "defend.approach-enemy", 65, {
                kind: "move_to_location",
                location: nEnemyHeroes[0].GetLocation(),
            });
            return;
        }
    }

    const creeps = bot.GetNearbyCreeps(900, true);
    if (creeps && creeps.length > 0 && (!enemiesAtHub || enemiesAtHub.length === 0)) {
        let best: Unit | null = null;
        let bestDmg = -1;
        for (const c of creeps) {
            if (jmz.IsValid(c) && jmz.CanBeAttacked(c)) {
                const dmg = c.GetAttackDamage();
                if (dmg > bestDmg) {
                    best = c;
                    bestDmg = dmg;
                }
            }
        }
        if (best) {
            dispatchDefendIntent(bot, "defend.attack-creep", 60, {
                kind: "attack_unit",
                target: best,
                once: true,
            });
            return;
        }
    }

    if (bld && ShouldDefend(bot, bld, 1600)) {
        dispatchDefendIntent(bot, "defend.attack-move-threatened-building", 55, {
            kind: "attack_move",
            location: add(hub, jmz.RandomForwardVector(300)),
        });
        return;
    }

    const dist = ds.distanceToLane[lane] || GetUnitToLocationDistance(bot, hub);
    if ((ds.weAreStronger || ds.nInRangeAlly.length >= ds.nInRangeEnemy.length) && dist < SEARCH_RANGE_DEFAULT) {
        dispatchDefendIntent(bot, "defend.attack-move-hub", 50, {
            kind: "attack_move",
            location: add(hub, jmz.RandomForwardVector(300)),
        });
    } else if (dist > SEARCH_RANGE_DEFAULT * 1.7) {
        dispatchDefendIntent(bot, "defend.move-to-hub", 45, {
            kind: "move_to_location",
            location: add(hub, jmz.RandomForwardVector(300)),
        });
    } else {
        dispatchDefendIntent(bot, "defend.position-near-hub", 40, {
            kind: "move_to_location",
            location: add(hub, jmz.RandomForwardVector(1000)),
        });
    }
}

export function OnEnd() {
    // no-op
}
