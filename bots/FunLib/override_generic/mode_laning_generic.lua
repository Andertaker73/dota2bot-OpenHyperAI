local J = require(GetScriptDirectory() .. "/FunLib/jmz_func")

local bot = GetBot()
if bot == nil then return nil end

local botName = bot:GetUnitName()
if bot:IsInvulnerable()
    or not bot:IsHero()
    or not bot:IsAlive()
    or not string.find(botName, "hero")
    or bot:IsIllusion()
then
    return nil
end

local assignedLane = nil
local botAssignedLane = nil
local nEnemyCreeps = nil
local nFurthestEnemyAttackRange = 0
local nInRangeEnemy = nil
local botAttackRange = bot:GetAttackRange()
local attackDamage = bot:GetAttackDamage()

local function GetBotTargetLane()
    if assignedLane ~= nil then return assignedLane end

    local position = J.GetPosition(bot)
    if GetTeam() == TEAM_RADIANT then
        if position == 2 then assignedLane = LANE_MID
        elseif position == 1 or position == 5 then assignedLane = LANE_BOT
        elseif position == 3 or position == 4 then assignedLane = LANE_TOP
        end
    else
        if position == 2 then assignedLane = LANE_MID
        elseif position == 1 or position == 5 then assignedLane = LANE_TOP
        elseif position == 3 or position == 4 then assignedLane = LANE_BOT
        end
    end

    return assignedLane or bot:GetAssignedLane()
end

local function GetFurthestEnemyAttackRange(enemyList)
    local attackRange = 0
    if enemyList == nil then return attackRange end

    for _, enemy in pairs(enemyList) do
        if J.IsValidHero(enemy) and not J.IsSuspiciousIllusion(enemy) then
            attackRange = math.max(attackRange, enemy:GetAttackRange())
        end
    end

    return attackRange
end

local function GetBestLastHitCreep(creepList)
    if creepList == nil then return nil end

    local dmgDelta = attackDamage * 0.7
    local moveToCreep = nil
    for _, creep in pairs(creepList) do
        if J.IsValid(creep) and J.CanBeAttacked(creep) then
            local attackDelay = J.GetAttackProDelayTime(bot, creep)
            if J.WillKillTarget(creep, attackDamage, DAMAGE_TYPE_PHYSICAL, attackDelay) then
                return creep, false
            end
            if J.WillKillTarget(creep, attackDamage + dmgDelta, DAMAGE_TYPE_PHYSICAL, attackDelay) then
                moveToCreep = creep
            end
        end
    end

    if moveToCreep then
        return moveToCreep, true
    end
    return nil
end

local function GetDesire()
    if J.GetHP(bot) < 0.45 and nInRangeEnemy ~= nil and #nInRangeEnemy > 0 then
        return BOT_MODE_DESIRE_NONE
    end

    if bot:IsInvulnerable()
        or not bot:IsHero()
        or not bot:IsAlive()
        or not string.find(botName, "hero")
        or bot:IsIllusion()
    then
        return BOT_MODE_DESIRE_NONE
    end

    local botLevel = bot:GetLevel()
    local currentTime = DotaTime()
    botAttackRange = bot:GetAttackRange()
    nEnemyCreeps = bot:GetNearbyLaneCreeps(math.max(1000, botAttackRange + 400), true)
    nInRangeEnemy = bot:GetNearbyHeroes(1600, true, BOT_MODE_NONE)
    nFurthestEnemyAttackRange = GetFurthestEnemyAttackRange(nInRangeEnemy)
    botAssignedLane = GetBotTargetLane()

    attackDamage = bot:GetAttackDamage()
    if bot:GetItemSlotType(bot:FindItemSlot("item_quelling_blade")) == ITEM_SLOT_TYPE_MAIN then
        if bot:GetAttackRange() > 310 or bot:GetUnitName() == "npc_dota_hero_templar_assassin" then
            attackDamage = attackDamage + 4
        else
            attackDamage = attackDamage + 8
        end
    end

    if GetGameMode() == 23 then currentTime = currentTime * 1.65 end
    if currentTime < 0 then return BOT_ACTION_DESIRE_NONE end
    if J.GetEnemiesAroundAncient(bot, 3200) > 0 then return BOT_MODE_DESIRE_NONE end

    if bot:WasRecentlyDamagedByAnyHero(5)
        and #J.Utils.GetLastSeenEnemyIdsNearLocation(bot:GetLocation(), 800) > 0
    then
        local laneFrontLocation = GetLaneFrontLocation(GetTeam(), bot:GetAssignedLane(), 0)
        local distFromLane = GetUnitToLocationDistance(bot, laneFrontLocation)
        if not J.WeAreStronger(bot, 1200) or (distFromLane > 700 and J.GetHP(bot) < 0.7) then
            return BOT_MODE_DESIRE_NONE
        end
    end

    if J.Utils.IsTeamPushingSecondTierOrHighGround(bot) then
        return BOT_MODE_DESIRE_NONE
    end

    if J.IsInLaningPhase() then
        local hitCreep = GetBestLastHitCreep(nEnemyCreeps)
        if J.IsValid(hitCreep)
            and (J.GetPosition(bot) <= 2 or not J.IsThereNonSelfCoreNearby(700))
        then
            return 0.9
        end
    end

    if GetGameMode() == GAMEMODE_1V1MID or GetGameMode() == GAMEMODE_MO then
        return 1
    end
    if currentTime <= 10 then return 0.268 end
    if currentTime <= 9 * 60 and botLevel <= 7 then return 0.446 end
    if currentTime <= 12 * 60 and botLevel <= 11 then return 0.369 end
    if botLevel <= 14 and J.GetCoresAverageNetworth() < 7000 then return 0.2 end

    J.Utils.GameStates.passiveLaningTime = true

    local enemies = bot:GetNearbyHeroes(1400, true, BOT_MODE_NONE)
    if enemies ~= nil then
        for _, enemy in pairs(enemies) do
            if J.IsValidHero(enemy) and not J.IsSuspiciousIllusion(enemy) then
                local enemyHP = J.GetHP(enemy)
                if enemyHP < 0.4 or J.IsDisabled(enemy) then
                    local alliesNearEnemy = J.GetAlliesNearLoc(enemy:GetLocation(), 1000)
                    if #alliesNearEnemy <= 1 then
                        return RemapValClamped(J.GetHP(bot), 0.2, 0.6, BOT_MODE_DESIRE_NONE, BOT_MODE_DESIRE_HIGH)
                    end
                end
            end
        end
    end

    return 0.01
end

return {
    GetDesire = GetDesire,
    GetBotTargetLane = GetBotTargetLane,
}
