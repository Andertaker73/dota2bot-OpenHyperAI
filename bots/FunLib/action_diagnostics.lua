local ActionDiagnostics = {}
local Utils = nil

local LOG_INTERVAL = 2.0

function ActionDiagnostics:Log(bot, key, message)
    if Utils == nil then
        Utils = require(GetScriptDirectory().."/FunLib/utils")
    end
    if not Utils.ActionDiagnosticsEnabled then return end

    local now = DotaTime()
    local logTimes = bot._ohaActionDiagnosticLogTimes
    if logTimes == nil then
        logTimes = {}
        bot._ohaActionDiagnosticLogTimes = logTimes
    end

    local lastLoggedAt = logTimes[key]
    if lastLoggedAt ~= nil and now - lastLoggedAt < LOG_INTERVAL then
        return
    end

    logTimes[key] = now
    print("[OHA ACTION] " .. bot:GetUnitName() .. " " .. message)
end

return ActionDiagnostics
