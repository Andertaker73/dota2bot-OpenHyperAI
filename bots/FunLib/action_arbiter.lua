local ActionArbiter = {}

local supportedIntents = {
    attack_unit = true,
    attack_move = true,
    move_to_unit = true,
    move_to_location = true,
    move_directly = true,
    use_ability_on_location = true,
    use_ability_on_entity = true,
    use_ability_on_tree = true,
    use_ability = true,
    queue_sequence = true,
    push_sequence = true,
    pick_up_rune = true,
    pick_up_item = true,
    clear_actions = true,
}

local function copyQueueSequenceSteps(steps, isPushSequence)
    assert(type(steps) == "table" and #steps > 0, "action sequence intent requires non-empty steps")

    local copied = {}
    for index, step in ipairs(steps) do
        assert(type(step) == "table", "queue_sequence steps must be tables")
        local kind = step.kind
        local accepted = { kind = kind }

        if isPushSequence then
            assert(kind == "use_ability" and step.ability ~= nil,
                "push_sequence only supports use_ability steps")
            accepted.ability = step.ability
        elseif kind == "delay" then
            assert(type(step.duration) == "number" and step.duration >= 0 and step.duration < math.huge,
                "queue_sequence delay requires a finite non-negative duration")
            accepted.duration = step.duration
        elseif kind == "use_ability_immediate" then
            assert(step.ability ~= nil, "queue_sequence use_ability_immediate step requires an ability")
            accepted.ability = step.ability
        elseif kind == "use_ability" then
            assert(step.ability ~= nil, "queue_sequence use_ability step requires an ability")
            accepted.ability = step.ability
        elseif kind == "use_ability_on_location" then
            assert(step.ability ~= nil and step.location ~= nil,
                "queue_sequence use_ability_on_location step requires an ability and location")
            accepted.ability = step.ability
            accepted.location = step.location
        elseif kind == "use_ability_on_entity" then
            assert(step.ability ~= nil and step.target ~= nil,
                "queue_sequence use_ability_on_entity step requires an ability and target")
            accepted.ability = step.ability
            accepted.target = step.target
        elseif kind == "attack_unit" then
            assert(step.target ~= nil and type(step.once) == "boolean",
                "queue_sequence attack_unit step requires a target and once flag")
            accepted.target = step.target
            accepted.once = step.once
        elseif kind == "attack_move" then
            assert(step.location ~= nil, "queue_sequence attack_move step requires a location")
            accepted.location = step.location
        else
            error("queue_sequence received an unsupported step kind at index " .. index)
        end

        copied[index] = accepted
    end

    assert(#copied == #steps, "queue_sequence steps must be a contiguous array")
    return copied
end

local function isPushSequenceActionable(steps)
    if type(steps) ~= "table" or #steps == 0 then return false end

    for _, step in ipairs(steps) do
        if step.kind ~= "use_ability" or step.ability == nil then
            return false
        end
    end

    return true
end

local function isQueueSequenceActionable(steps)
    if type(steps) ~= "table" or #steps == 0 then return false end

    for _, step in ipairs(steps) do
        if step.kind == "use_ability" or step.kind == "use_ability_immediate" then
            if step.ability == nil then return false end
        elseif step.kind == "use_ability_on_location" then
            if step.ability == nil or step.location == nil then return false end
        elseif step.kind == "use_ability_on_entity" or step.kind == "attack_unit" then
            if step.target == nil or not step.target:IsAlive() then return false end
            if step.kind == "use_ability_on_entity" and step.ability == nil then return false end
        elseif step.kind == "attack_move" then
            if step.location == nil then return false end
        elseif step.kind == "delay" then
            if type(step.duration) ~= "number" or step.duration < 0 or step.duration >= math.huge then
                return false
            end
        else
            return false
        end
    end

    return true
end

function ActionArbiter:NewTick(now)
    assert(type(now) == "number", "ActionArbiter.NewTick requires a numeric time")

    return {
        now = now,
        candidates = {},
        resolved = false,
    }
end

function ActionArbiter:Submit(tick, candidate)
    assert(type(tick) == "table" and type(tick.candidates) == "table",
        "ActionArbiter.Submit requires a tick context")
    assert(not tick.resolved, "ActionArbiter cannot accept candidates after resolution")
    assert(type(candidate) == "table", "ActionArbiter.Submit requires a candidate")
    assert(type(candidate.source) == "string" and candidate.source ~= "",
        "ActionArbiter candidate requires a source")
    assert(type(candidate.priority) == "number", "ActionArbiter candidate requires a numeric priority")
    assert(type(candidate.desire) == "number", "ActionArbiter candidate requires a numeric desire")
    assert(type(candidate.expiresAt) == "number", "ActionArbiter candidate requires an expiration time")
    assert(type(candidate.intent) == "table", "ActionArbiter candidate requires an intent")

    local intent = candidate.intent
    assert(supportedIntents[intent.kind], "ActionArbiter received an unsupported intent kind")

    local copiedSequenceSteps = nil
    if intent.kind == "pick_up_rune" then
        assert(type(intent.rune) == "number", "pick_up_rune intent requires a numeric rune")
    elseif intent.kind == "pick_up_item" then
        assert(intent.target ~= nil, "pick_up_item intent requires an item")
    elseif intent.kind == "queue_sequence" or intent.kind == "push_sequence" then
        copiedSequenceSteps = copyQueueSequenceSteps(intent.steps, intent.kind == "push_sequence")
    elseif intent.kind == "clear_actions" then
        assert(type(intent.stop) == "boolean", "clear_actions intent requires a stop flag")
    elseif intent.kind == "move_to_location" or intent.kind == "move_directly"
        or intent.kind == "attack_move"
        or intent.kind == "use_ability_on_location"
    then
        assert(intent.location ~= nil, "location intent requires a location")
    elseif intent.kind == "use_ability_on_tree" then
        assert(type(intent.tree) == "number", "use_ability_on_tree intent requires a numeric tree")
    elseif intent.kind ~= "use_ability" then
        assert(intent.target ~= nil, intent.kind .. " intent requires a target")
    end
    if intent.kind == "use_ability" or intent.kind == "use_ability_on_location"
        or intent.kind == "use_ability_on_entity" or intent.kind == "use_ability_on_tree"
    then
        assert(intent.ability ~= nil, intent.kind .. " intent requires an ability")
    end
    if intent.kind == "attack_unit" then
        assert(type(intent.once) == "boolean", "attack_unit intent requires a once flag")
    end

    local accepted = {
        source = candidate.source,
        priority = candidate.priority,
        desire = candidate.desire,
        expiresAt = candidate.expiresAt,
        intent = {
            kind = intent.kind,
            target = intent.target,
            location = intent.location,
            ability = intent.ability,
            tree = intent.tree,
            steps = copiedSequenceSteps,
            once = intent.once,
            rune = intent.rune,
            stop = intent.stop,
        },
    }

    table.insert(tick.candidates, accepted)
    return accepted
end

function ActionArbiter:CanDispatch(bot, candidate, now)
    assert(bot ~= nil, "ActionArbiter.CanDispatch requires a bot")
    assert(type(candidate) == "table", "ActionArbiter.CanDispatch requires a candidate")
    assert(type(now) == "number", "ActionArbiter.CanDispatch requires a numeric time")

    local sequenceState = bot._actionSequenceDispatchState
    if sequenceState ~= nil then
        local sequenceIsActive = bot:IsAlive()
            and (bot:NumQueuedActions() > 0
                or bot:IsUsingAbility()
                or bot:IsCastingAbility()
                or bot:IsChanneling())
        if not sequenceIsActive then
            bot._actionSequenceDispatchState = nil
        elseif candidate.priority <= sequenceState.priority
            and (candidate.priority < sequenceState.priority or candidate.desire <= sequenceState.desire)
        then
            return false
        end
    end

    local state = bot._actionDispatchState
    if state == nil or state.now ~= now then
        return true
    end

    local previous = state.candidate
    if previous == nil then return true end

    return candidate.priority > previous.priority
        or (candidate.priority == previous.priority and candidate.desire > previous.desire)
end

function ActionArbiter:RecordDispatch(bot, candidate, now)
    assert(bot ~= nil, "ActionArbiter.RecordDispatch requires a bot")
    assert(type(candidate) == "table", "ActionArbiter.RecordDispatch requires a candidate")
    assert(type(now) == "number", "ActionArbiter.RecordDispatch requires a numeric time")

    if candidate.intent.kind == "clear_actions" then
        bot._actionSequenceDispatchState = nil
        if candidate.intent.stop then
            bot._actionDispatchState = nil
        end
        return
    end

    if candidate.intent.kind == "queue_sequence" or candidate.intent.kind == "push_sequence" then
        bot._actionSequenceDispatchState = {
            priority = candidate.priority,
            desire = candidate.desire,
        }
    else
        bot._actionSequenceDispatchState = nil
    end

    bot._actionDispatchState = {
        now = now,
        candidate = candidate,
    }
end

function ActionArbiter:Resolve(tick, now)
    assert(type(tick) == "table" and type(tick.candidates) == "table",
        "ActionArbiter.Resolve requires a tick context")
    assert(not tick.resolved, "ActionArbiter tick can only be resolved once")
    assert(type(now) == "number", "ActionArbiter.Resolve requires a numeric time")

    local winner = nil
    for _, candidate in ipairs(tick.candidates) do
        local intent = candidate.intent
        local intentIsActionable = false
        if intent.kind == "move_to_location" or intent.kind == "move_directly"
            or intent.kind == "attack_move"
        then
            intentIsActionable = true
        elseif intent.kind == "pick_up_rune" then
            intentIsActionable = type(intent.rune) == "number"
        elseif intent.kind == "pick_up_item" then
            intentIsActionable = intent.target ~= nil and not intent.target:IsNull()
        elseif intent.kind == "clear_actions" then
            intentIsActionable = type(intent.stop) == "boolean"
        elseif intent.kind == "use_ability" then
            intentIsActionable = intent.ability ~= nil
        elseif intent.kind == "use_ability_on_location" then
            intentIsActionable = intent.ability ~= nil and intent.location ~= nil
        elseif intent.kind == "use_ability_on_tree" then
            intentIsActionable = intent.ability ~= nil and type(intent.tree) == "number"
        elseif intent.kind == "queue_sequence" then
            intentIsActionable = isQueueSequenceActionable(intent.steps)
        elseif intent.kind == "push_sequence" then
            intentIsActionable = isPushSequenceActionable(intent.steps)
        elseif intent.kind == "use_ability_on_entity" then
            intentIsActionable = intent.ability ~= nil
                and intent.target ~= nil
                and intent.target:IsAlive()
        else
            intentIsActionable = intent.target ~= nil and intent.target:IsAlive()
        end
        if candidate.expiresAt >= now and intentIsActionable
            and (winner == nil
                or candidate.priority > winner.priority
                or (candidate.priority == winner.priority and candidate.desire > winner.desire))
        then
            winner = candidate
        end
    end

    tick.resolved = true
    return winner
end

function ActionArbiter:Execute(bot, candidate)
    if bot == nil or candidate == nil or not bot:IsAlive() then
        return false
    end

    local intent = candidate.intent
    if intent.kind == "attack_unit" then
        if intent.target == nil or not intent.target:IsAlive() then
            return false
        end
        bot:SetTarget(intent.target)
        bot:Action_AttackUnit(intent.target, intent.once)
        return true
    end

    if intent.kind == "move_to_unit" then
        if intent.target == nil or not intent.target:IsAlive() then
            return false
        end
        bot:Action_MoveToUnit(intent.target)
        return true
    end

    if intent.kind == "move_to_location" then
        if intent.location == nil then
            return false
        end
        bot:Action_MoveToLocation(intent.location)
        return true
    end

    if intent.kind == "move_directly" then
        if intent.location == nil then
            return false
        end
        bot:Action_MoveDirectly(intent.location)
        return true
    end

    if intent.kind == "attack_move" then
        if intent.location == nil then
            return false
        end
        bot:Action_AttackMove(intent.location)
        return true
    end

    if intent.kind == "use_ability" then
        if intent.ability == nil then
            return false
        end
        bot:Action_UseAbility(intent.ability)
        return true
    end

    if intent.kind == "pick_up_rune" then
        if type(intent.rune) ~= "number" then
            return false
        end
        bot:Action_PickUpRune(intent.rune)
        return true
    end

    if intent.kind == "pick_up_item" then
        if intent.target == nil or intent.target:IsNull() then
            return false
        end
        bot:Action_PickUpItem(intent.target)
        return true
    end

    if intent.kind == "clear_actions" then
        if type(intent.stop) ~= "boolean" then
            return false
        end
        bot:Action_ClearActions(intent.stop)
        return true
    end

    if intent.kind == "use_ability_on_location" then
        if intent.ability == nil or intent.location == nil then
            return false
        end
        bot:Action_UseAbilityOnLocation(intent.ability, intent.location)
        return true
    end

    if intent.kind == "use_ability_on_entity" then
        if intent.ability == nil or intent.target == nil or not intent.target:IsAlive() then
            return false
        end
        bot:Action_UseAbilityOnEntity(intent.ability, intent.target)
        return true
    end

    if intent.kind == "use_ability_on_tree" then
        if intent.ability == nil or type(intent.tree) ~= "number" then
            return false
        end
        bot:Action_UseAbilityOnTree(intent.ability, intent.tree)
        return true
    end

    if intent.kind == "push_sequence" then
        if not isPushSequenceActionable(intent.steps) then
            return false
        end

        for _, step in ipairs(intent.steps) do
            bot:ActionPush_UseAbility(step.ability)
        end
        return true
    end

    if intent.kind == "queue_sequence" then
        if not isQueueSequenceActionable(intent.steps) then
            return false
        end

        for _, step in ipairs(intent.steps) do
            if step.kind == "use_ability_immediate" then
                bot:Action_UseAbility(step.ability)
            elseif step.kind == "use_ability" then
                bot:ActionQueue_UseAbility(step.ability)
            elseif step.kind == "use_ability_on_location" then
                bot:ActionQueue_UseAbilityOnLocation(step.ability, step.location)
            elseif step.kind == "use_ability_on_entity" then
                bot:ActionQueue_UseAbilityOnEntity(step.ability, step.target)
            elseif step.kind == "attack_unit" then
                bot:ActionQueue_AttackUnit(step.target, step.once)
            elseif step.kind == "attack_move" then
                bot:ActionQueue_AttackMove(step.location)
            elseif step.kind == "delay" then
                bot:ActionQueue_Delay(step.duration)
            end
        end
        return true
    end

    error("ActionArbiter.Execute received an unsupported intent kind")
end

return ActionArbiter
