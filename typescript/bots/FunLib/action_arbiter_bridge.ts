declare function GetScriptDirectory(): string;

import { Ability, Item, Rune, Unit, Vector } from "bots/ts_libs/dota";

type ActionIntent =
    | { kind: "attack_unit"; target: Unit; once: boolean }
    | { kind: "attack_move"; location: Vector }
    | { kind: "move_to_unit"; target: Unit }
    | { kind: "move_to_location"; location: Vector }
    | { kind: "move_directly"; location: Vector }
    | { kind: "use_ability"; ability: Ability | Item }
    | { kind: "use_ability_on_location"; ability: Ability | Item; location: Vector }
    | { kind: "use_ability_on_entity"; ability: Ability | Item; target: Unit }
    | { kind: "pick_up_rune"; rune: Rune }
    | { kind: "clear_actions"; stop: boolean };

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

interface ActionDiagnosticsApi {
    Log(bot: Unit, key: string, message: string): void;
}

const ActionDiagnostics = dofile(GetScriptDirectory() + "/FunLib/action_diagnostics") as ActionDiagnosticsApi;

export function dispatchActionIntent(bot: Unit, source: string, priority: number, intent: ActionIntent): boolean {
    const tick = ActionArbiter.NewTick(DotaTime());
    const desire = bot.GetActiveModeDesire();
    ActionArbiter.Submit(tick, {
        source,
        priority,
        desire,
        expiresAt: tick.now + 0.25,
        intent,
    });
    const winner = ActionArbiter.Resolve(tick, DotaTime());
    const executed = ActionArbiter.Execute(bot, winner);
    const outcome = winner === undefined ? "no_winner" : executed ? "executed" : "execution_failed";
    const selectedSource = winner?.source ?? source;
    const selectedPriority = winner?.priority ?? priority;
    const selectedDesire = winner?.desire ?? desire;
    const selectedIntent = winner?.intent.kind ?? intent.kind;

    ActionDiagnostics.Log(
        bot,
        `dispatch:${selectedSource}:${selectedIntent}:${outcome}`,
        `dispatch source=${selectedSource} intent=${selectedIntent} priority=${selectedPriority} desire=${selectedDesire} result=${outcome}`,
    );
    return executed;
}
