--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____exports = {}
local ActionArbiter = dofile(GetScriptDirectory() .. "/FunLib/action_arbiter")
local ActionDiagnostics = dofile(GetScriptDirectory() .. "/FunLib/action_diagnostics")
function ____exports.dispatchActionIntent(bot, source, priority, intent)
    local now = DotaTime()
    local tick = ActionArbiter:NewTick(now)
    local desire = bot:GetActiveModeDesire()
    local candidate = ActionArbiter:Submit(tick, {
        source = source,
        priority = priority,
        desire = desire,
        expiresAt = tick.now + 0.25,
        intent = intent
    })
    if not ActionArbiter:CanDispatch(bot, candidate, now) then
        ActionDiagnostics:Log(
            bot,
            ((("dispatch:" .. source) .. ":") .. intent.kind) .. ":superseded",
            ((((((("dispatch source=" .. source) .. " intent=") .. intent.kind) .. " priority=") .. tostring(priority)) .. " desire=") .. tostring(desire)) .. " result=superseded_by_higher_priority_same_tick"
        )
        return false
    end
    local winner = ActionArbiter:Resolve(tick, now)
    local executed = ActionArbiter:Execute(bot, winner)
    if executed and winner ~= nil then
        ActionArbiter:RecordDispatch(bot, winner, now)
    end
    local outcome = winner == nil and "no_winner" or (executed and "executed" or "execution_failed")
    local selectedSource = winner and winner.source or source
    local selectedPriority = winner and winner.priority or priority
    local selectedDesire = winner and winner.desire or desire
    local selectedIntent = winner and winner.intent.kind or intent.kind
    ActionDiagnostics:Log(
        bot,
        (((("dispatch:" .. selectedSource) .. ":") .. selectedIntent) .. ":") .. outcome,
        (((((((("dispatch source=" .. selectedSource) .. " intent=") .. selectedIntent) .. " priority=") .. tostring(selectedPriority)) .. " desire=") .. tostring(selectedDesire)) .. " result=") .. outcome
    )
    return executed
end
return ____exports
