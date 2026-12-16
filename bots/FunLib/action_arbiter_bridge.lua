--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____exports = {}
local ActionArbiter = dofile(GetScriptDirectory() .. "/FunLib/action_arbiter")
function ____exports.dispatchActionIntent(bot, source, priority, intent)
    local tick = ActionArbiter:NewTick(DotaTime())
    ActionArbiter:Submit(
        tick,
        {
            source = source,
            priority = priority,
            desire = bot:GetActiveModeDesire(),
            expiresAt = tick.now + 0.25,
            intent = intent
        }
    )
    local winner = ActionArbiter:Resolve(
        tick,
        DotaTime()
    )
    return ActionArbiter:Execute(bot, winner)
end
return ____exports
