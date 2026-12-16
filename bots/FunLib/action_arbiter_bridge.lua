--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____exports = {}
local ActionArbiter = dofile(GetScriptDirectory() .. "/FunLib/action_arbiter")
local ActionDiagnostics = dofile(GetScriptDirectory() .. "/FunLib/action_diagnostics")
function ____exports.dispatchActionIntent(bot, source, priority, intent)
    local tick = ActionArbiter:NewTick(DotaTime())
    local desire = bot:GetActiveModeDesire()
    ActionArbiter:Submit(tick, {
        source = source,
        priority = priority,
        desire = desire,
        expiresAt = tick.now + 0.25,
        intent = intent
    })
    local winner = ActionArbiter:Resolve(
        tick,
        DotaTime()
    )
    local executed = ActionArbiter:Execute(bot, winner)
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
