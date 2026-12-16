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
    pick_up_rune = true,
    pick_up_item = true,
    clear_actions = true,
}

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

    if intent.kind == "pick_up_rune" then
        assert(type(intent.rune) == "number", "pick_up_rune intent requires a numeric rune")
    elseif intent.kind == "pick_up_item" then
        assert(intent.target ~= nil, "pick_up_item intent requires an item")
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
        if candidate.intent.stop then
            bot._actionDispatchState = nil
        end
        return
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

    error("ActionArbiter.Execute received an unsupported intent kind")
end

return ActionArbiter
