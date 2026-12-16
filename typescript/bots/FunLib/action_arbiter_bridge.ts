declare function GetScriptDirectory(): string;

import { Ability, Item, Unit, Vector } from "bots/ts_libs/dota";

type ActionIntent =
    | { kind: "attack_unit"; target: Unit; once: boolean }
    | { kind: "attack_move"; location: Vector }
    | { kind: "move_to_unit"; target: Unit }
    | { kind: "move_to_location"; location: Vector }
    | { kind: "use_ability_on_location"; ability: Ability | Item; location: Vector }
    | { kind: "use_ability_on_entity"; ability: Ability; target: Unit };

interface ActionCandidate {
    source: string;
    priority: number;
    desire: number;
    expiresAt: number;
    intent: ActionIntent;
}

interface ActionTick {
    now: number;
    candidates: ActionCandidate[];
    resolved: boolean;
}

interface ActionArbiterApi {
    NewTick(now: number): ActionTick;
    Submit(tick: ActionTick, candidate: ActionCandidate): ActionCandidate;
    Resolve(tick: ActionTick, now: number): ActionCandidate | undefined;
    Execute(bot: Unit, candidate: ActionCandidate | undefined): boolean;
}

const ActionArbiter = dofile(GetScriptDirectory() + "/FunLib/action_arbiter") as ActionArbiterApi;

export function dispatchActionIntent(bot: Unit, source: string, priority: number, intent: ActionIntent): boolean {
    const tick = ActionArbiter.NewTick(DotaTime());
    ActionArbiter.Submit(tick, {
        source,
        priority,
        desire: bot.GetActiveModeDesire(),
        expiresAt: tick.now + 0.25,
        intent,
    });
    const winner = ActionArbiter.Resolve(tick, DotaTime());
    return ActionArbiter.Execute(bot, winner);
}
