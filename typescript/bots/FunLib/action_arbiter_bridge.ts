declare function GetScriptDirectory(): string;

import { Ability, Item, Rune, Unit, Vector } from "bots/ts_libs/dota";

type ActionSequenceStep =
    | { kind: "use_ability"; ability: Ability | Item }
    | { kind: "use_ability_immediate"; ability: Ability | Item }
    | { kind: "use_ability_on_location"; ability: Ability | Item; location: Vector }
    | { kind: "use_ability_on_entity"; ability: Ability | Item; target: Unit }
    | { kind: "attack_unit"; target: Unit; once: boolean }
    | { kind: "attack_move"; location: Vector }
    | { kind: "delay"; duration: number };

type ActionPushSequenceStep = { kind: "use_ability"; ability: Ability | Item };

type ActionIntent =
    | { kind: "attack_unit"; target: Unit; once: boolean }
    | { kind: "attack_move"; location: Vector }
    | { kind: "move_to_unit"; target: Unit }
    | { kind: "move_to_location"; location: Vector }
    | { kind: "move_directly"; location: Vector }
    | { kind: "use_ability"; ability: Ability | Item }
    | { kind: "use_ability_on_location"; ability: Ability | Item; location: Vector }
    | { kind: "use_ability_on_entity"; ability: Ability | Item; target: Unit }
    | { kind: "use_ability_on_tree"; ability: Ability | Item; tree: number }
    | { kind: "queue_sequence"; steps: ActionSequenceStep[] }
    | { kind: "push_sequence"; steps: ActionPushSequenceStep[] }
    | { kind: "pick_up_rune"; rune: Rune }
    | { kind: "pick_up_item"; target: Item }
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
    CanDispatch(bot: Unit, candidate: ActionCandidate, now: number): boolean;
    RecordDispatch(bot: Unit, candidate: ActionCandidate, now: number): void;
    Resolve(tick: ActionTick, now: number): ActionCandidate | undefined;
    Execute(bot: Unit, candidate: ActionCandidate | undefined): boolean;
}

const ActionArbiter = dofile(GetScriptDirectory() + "/FunLib/action_arbiter") as ActionArbiterApi;

interface ActionDiagnosticsApi {
    Log(bot: Unit, key: string, message: string): void;
}

const ActionDiagnostics = dofile(GetScriptDirectory() + "/FunLib/action_diagnostics") as ActionDiagnosticsApi;

export function dispatchActionIntent(bot: Unit, source: string, priority: number, intent: ActionIntent): boolean {
    const now = DotaTime();
    const tick = ActionArbiter.NewTick(now);
    const desire = bot.GetActiveModeDesire();
    const candidate = ActionArbiter.Submit(tick, {
        source,
        priority,
        desire,
        expiresAt: tick.now + 0.25,
        intent,
    });

    if (!ActionArbiter.CanDispatch(bot, candidate, now)) {
        ActionDiagnostics.Log(
            bot,
            `dispatch:${source}:${intent.kind}:superseded`,
            `dispatch source=${source} intent=${intent.kind} priority=${priority} desire=${desire} result=blocked_by_existing_dispatch`,
        );
        return false;
    }

    const winner = ActionArbiter.Resolve(tick, now);
    const executed = ActionArbiter.Execute(bot, winner);
    if (executed && winner !== undefined) {
        ActionArbiter.RecordDispatch(bot, winner, now);
    }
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
