# Code Map — OpenHyperAI

> Gerado automaticamente por `scripts/generate-code-map.js`. Não edite manualmente.

## `bots/FunLib/action_arbiter.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `copyQueueSequenceSteps` | steps, isPushSequence | — | não | — | 20 |
| `isPushSequenceActionable` | steps | — | não | — | 66 |
| `isQueueSequenceActionable` | steps | — | não | — | 78 |
| `ActionArbiter.NewTick` | now | — | não | bots/FunLib/action_arbiter_bridge.lua<br>bots/mode_laning_generic.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 101 |
| `ActionArbiter.Submit` | tick, candidate | — | não | bots/FunLib/action_arbiter_bridge.lua<br>bots/mode_laning_generic.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 111 |
| `ActionArbiter.CanDispatch` | bot, candidate, now | — | não | bots/FunLib/action_arbiter_bridge.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 176 |
| `ActionArbiter.RecordDispatch` | bot, candidate, now | — | não | bots/FunLib/action_arbiter_bridge.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 209 |
| `ActionArbiter.Resolve` | tick, now | — | não | bots/FunLib/action_arbiter_bridge.lua<br>bots/mode_laning_generic.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 237 |
| `ActionArbiter.Execute` | bot, candidate | — | não | bots/FunLib/action_arbiter_bridge.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 287 |

## `bots/FunLib/jmz_func.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `J.HasMovableUndyingModifier` | botTarget, nDelay | — | sim | — | 64 |
| `J.GetUnitAllyCountAroundEnemyTarget` | target, nRadius | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_shadow_demon.lua<br>bots/BotLib/hero_warlock.lua | 82 |
| `J.GetAroundTargetEnemyUnitCount` | target, nRadius | — | sim | bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_medusa.lua<br>bots/BotLib/hero_shadow_demon.lua<br>bots/BotLib/hero_shadow_shaman.lua<br>bots/BotLib/hero_sven.lua | 94 |
| `J.GetAroundTargetLocEnemyUnitCount` | targetLoc, nRadius | — | sim | — | 99 |
| `J.GetAroundTargetEnemyHeroCount` | target, nRadius | — | sim | bots/BotLib/hero_jakiro.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_sven.lua | 106 |
| `J.GetNearbyAroundLocationUnitCount` | bEnemy, bHero, nRadius, vLoc | — | sim | bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_earthshaker.lua<br>bots/BotLib/hero_lion.lua<br>bots/BotLib/hero_viper.lua | 114 |
| `J.GetAttackEnemysAllyCreepCount` | target, nRadius | — | sim | bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_shadow_shaman.lua<br>bots/BotLib/hero_skeleton_king.lua<br>bots/BotLib/hero_sven.lua | 156 |
| `J.GetVulnerableWeakestUnit` | bot, bHero, bEnemy, nRadius | — | sim | bots/BotLib/hero_nyx_assassin.lua<br>bots/BotLib/hero_obsidian_destroyer.lua<br>bots/BotLib/hero_pangolier.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_shadow_demon.lua | 175 |
| `J.GetVulnerableUnitNearLoc` | bot, bHero, bEnemy, nCastRange, nRadius, vLoc | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_grimstroke.lua<br>bots/BotLib/hero_zuus.lua<br>bots/FunLib/rubick_hero/arc_warden.lua | 187 |
| `J.GetAoeEnemyHeroLocation` | bot, nCastRange, nRadius, nCount | — | sim | bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_death_prophet.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_kez.lua | 216 |
| `J.IsWithoutTarget` | bot | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_leshrac.lua<br>bots/BotLib/hero_magnataur.lua | 249 |
| `J.GetProperTarget` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 257 |
| `J.IsAllyCanKill` | target | — | sim | — | 283 |
| `J.IsOtherAllyCanKillTarget` | bot, target | — | sim | bots/BotLib/hero_mirana.lua<br>bots/BotLib/hero_sniper.lua<br>bots/BotLib/hero_zuus.lua<br>bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua | 322 |
| `J.GetRetreatingAlliesNearLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_winter_wyvern.lua<br>bots/FunLib/aba_defend.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 372 |
| `J.GetAlliesNearLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 396 |
| `J.GetEnemiesNearLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 419 |
| `J.GetAnyEnemiesNearLoc` | vLoc, nRadius | — | sim | — | 442 |
| `J.GetIllusionsNearLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_earthshaker.lua | 462 |
| `J.IsAllyHeroBetweenAllyAndEnemy` | hAlly, hEnemy, vLoc, nRadius | — | sim | bots/BotLib/hero_drow_ranger.lua | 485 |
| `J.IsUnderLongDurationStun` | enemyHero | — | sim | bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_winter_wyvern.lua | 523 |
| `J.GetUltimateAbility` | bot | — | sim | bots/ability_item_usage_generic.lua | 533 |
| `J.CanUseRefresherShard` | bot | — | sim | bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_invoker.lua<br>bots/ability_item_usage_generic.lua | 542 |
| `J.GetMostUltimateCDUnit` | — | — | sim | bots/mode_team_roam_generic.lua | 566 |
| `J.GetPickUltimateScepterUnit` | — | — | sim | — | 600 |
| `J.CanUseRefresherOrb` | bot | — | sim | — | 639 |
| `J.IsNoItemIllution` | bot | — | sim | bots/ability_item_usage_generic.lua | 659 |
| `J.IsNoAbilityIllution` | bot | — | sim | bots/ability_item_usage_generic.lua | 675 |
| `J.IsSuspiciousIllusion` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 693 |
| `J.CanCastAbilityOnTarget` | npcTarget, bIgnoreMagicImmune | — | sim | bots/BotLib/hero_bounty_hunter.lua<br>bots/FunLib/rubick_hero/bounty_hunter.lua | 772 |
| `J.CanCastAbility` | ability | — | sim | bots/BotLib/hero_bloodseeker.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_crystal_maiden.lua | 783 |
| `J.IsTier1` | tower | — | sim | — | 798 |
| `J.IsTier2` | tower | — | sim | — | 810 |
| `J.IsTier3p` | tower | — | sim | — | 822 |
| `J.CanBlinkDagger` | bot | — | sim | bots/BotLib/hero_mars.lua<br>bots/BotLib/hero_tinker.lua | 836 |
| `J.CanBlackKingBar` | bot | — | sim | bots/BotLib/hero_primal_beast.lua | 860 |
| `J.CanCastOnMagicImmune` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_beastmaster.lua | 883 |
| `J.IsNotImmune` | botTarget | — | sim | bots/FunLib/minion_lib/primal_split.lua | 892 |
| `J.FilterEnemiesForStun` | enemies | — | sim | bots/FunLib/minion_lib/primal_split.lua | 899 |
| `J.CanCastOnNonMagicImmune` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 910 |
| `J.IsInEtherealForm` | npcTarget | — | sim | bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_morphling.lua<br>bots/BotLib/hero_ringmaster.lua<br>bots/BotLib/hero_rubick.lua<br>bots/BotLib/hero_terrorblade.lua | 920 |
| `J.CanCastOnTargetAdvanced` | npcTarget | — | sim | bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 928 |
| `J.CanCastUnitSpellOnTarget` | npcTarget, nDelay | — | sim | — | 972 |
| `J.CanKillTarget` | npcTarget, dmg, dmgType | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 988 |
| `J.WillKillTarget` | npcTarget, dmg, dmgType, nDelay | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_dragon_knight.lua | 999 |
| `J.WillMixedDamageKillTarget` | npcTarget, nPhysicalDamge, nMagicalDamage, nPureDamage, nDelay | — | sim | bots/BotLib/hero_riki.lua | 1013 |
| `J.WillMagicKillTarget` | bot, npcTarget, dmg, nDelay | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_death_prophet.lua | 1032 |
| `J.HasForbiddenModifier` | npcTarget | — | sim | bots/BotLib/hero_legion_commander.lua<br>bots/BotLib/hero_sven.lua<br>bots/BotLib/hero_templar_assassin.lua<br>bots/ability_item_usage_generic.lua | 1080 |
| `J.GetHeroesTargetingUnit` | tUnits, hUnit | — | sim | bots/BotLib/hero_life_stealer.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_rune_generic.lua | 1130 |
| `J.GetSameUnitType` | hUnit, nRadius, sUnitName, bAttacking | — | sim | bots/mode_retreat_generic.lua | 1144 |
| `J.GetUnitListTotalAttackDamage` | bot, tUnits, fTimeInterval | — | sim | bots/mode_retreat_generic.lua | 1164 |
| `J.IsTargetedByEnemyWithModifier` | tUnits, sModifierName | — | sim | bots/mode_retreat_generic.lua | 1203 |
| `J.ShouldEscape` | bot | — | sim | bots/BotLib/hero_queenofpain.lua | 1216 |
| `J.GetClosestTeamLane` | unit | — | sim | bots/FunLib/minion_lib/illusions.lua<br>bots/FunLib/minion_lib/primal_split.lua | 1231 |
| `J.GetFirstBotInTeam` | — | — | sim | bots/mode_side_shop_generic.lua | 1254 |
| `J.GetSpecialUnits` | — | — | sim | bots/FunLib/minion_lib/illusions.lua | 1301 |
| `J.IsDisabled` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1305 |
| `J.IsTaunted` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_beastmaster.lua | 1338 |
| `J.IsInRange` | bot, npcTarget, nRadius | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1351 |
| `J.IsInLocRange` | npcTarget, nLoc, nRadius | — | sim | bots/BotLib/hero_death_prophet.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_lina.lua<br>bots/BotLib/hero_pugna.lua<br>bots/BotLib/hero_riki.lua | 1361 |
| `J.HasItemInInventory` | hItem | — | sim | bots/ability_item_usage_generic.lua | 1370 |
| `J.IsInTeamFight` | bot, nRadius | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 1374 |
| `J.GetItem` | itemName | — | sim | bots/BotLib/hero_tinker.lua<br>bots/FunLib/utils.lua<br>typescript/bots/FunLib/utils.ts | 1384 |
| `J.GetItem2` | bot, sItemName | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/responder_policy.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/jmz_func.d.ts<br>typescript/bots/FunLib/responder_policy.ts | 1399 |
| `J.IsRetreating` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1415 |
| `J.GetAbility` | bot, abilityName | — | sim | — | 1428 |
| `J.IsUnitNearby` | bot, tUnits, nRadius, sUnitName, bHero | — | sim | bots/mode_retreat_generic.lua | 1441 |
| `J.IsGoingOnSomeone` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1461 |
| `IsEnemyTerrorbladeNear` | unit, nRadius | — | não | — | 1473 |
| `GetUnitAttackDamage` | unit, fInterval, bIllusion | — | não | — | 1487 |
| `J.IsDefending` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 1525 |
| `J.IsAnyAllyDefending` | bot, lane | — | sim | typescript/bots/FunLib/jmz_func.d.ts | 1535 |
| `J.IsPushing` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 1553 |
| `J.MultipleAlliesArePushing` | — | — | sim | — | 1563 |
| `J.IsLaning` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua | 1578 |
| `J.IsDoingRoshan` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1585 |
| `J.IsFarming` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 1594 |
| `J.IsShopping` | bot | — | sim | — | 1607 |
| `J.GetTeamFountain` | — | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_dark_seer.lua<br>bots/BotLib/hero_earthshaker.lua<br>bots/BotLib/hero_furion.lua | 1618 |
| `J.GetEnemyFountain` | — | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_kunkka.lua<br>bots/BotLib/hero_marci.lua<br>bots/BotLib/hero_muerta.lua | 1631 |
| `J.GetComboItem` | bot, sItemName | — | sim | bots/BotLib/hero_arc_warden.lua | 1645 |
| `J.HasItem` | bot, sItemName | — | sim | bots/BotLib/hero_hoodwink.lua<br>bots/BotLib/hero_lone_druid_bear.lua<br>bots/BotLib/hero_primal_beast.lua<br>bots/FunLib/aba_item.lua<br>bots/FunLib/aba_site.lua | 1657 |
| `J.FindItemSlotNotInNonbackpack` | bot, sItemName | — | sim | bots/mode_roam_generic.lua | 1667 |
| `J.IsItemAvailable` | sItemName | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_chaos_knight.lua<br>bots/BotLib/hero_crystal_maiden.lua | 1673 |
| `J.GetMostHpUnit` | unitList | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_huskar.lua | 1687 |
| `J.GetLeastHpUnit` | unitList | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_sven.lua | 1709 |
| `J.IsAllowedToSpam` | bot, nManaCost | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bloodseeker.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_dazzle.lua | 1729 |
| `J.IsAllyUnitSpell` | sAbilityName | — | sim | bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_slark.lua | 1740 |
| `J.IsProjectileUnitSpell` | sAbilityName | — | sim | bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_slark.lua | 1747 |
| `J.IsOnlyProjectileSpell` | sAbilityName | — | sim | — | 1755 |
| `J.IsStunProjectileSpell` | sAbilityName | — | sim | — | 1762 |
| `J.IsWillBeCastUnitTargetSpell` | bot, nRadius | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_life_stealer.lua<br>bots/BotLib/hero_morphling.lua<br>bots/BotLib/hero_nyx_assassin.lua | 1769 |
| `J.IsWillBeCastPointSpell` | bot, nRadius | — | sim | bots/BotLib/hero_life_stealer.lua<br>bots/ability_item_usage_generic.lua | 1812 |
| `J.IsProjectileIncoming` | bot, range | — | sim | bots/ability_item_usage_generic.lua | 1841 |
| `J.IsUnitTargetProjectileIncoming` | bot, range | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_morphling.lua<br>bots/BotLib/hero_nyx_assassin.lua<br>bots/BotLib/hero_pangolier.lua | 1866 |
| `J.IsStunProjectileIncoming` | bot, range | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_dark_willow.lua<br>bots/BotLib/hero_ember_spirit.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_furion.lua | 1895 |
| `J.IsAttackProjectileIncoming` | bot, range | — | sim | bots/ability_item_usage_generic.lua | 1915 |
| `J.IsNotAttackProjectileIncoming` | bot, range | — | sim | bots/BotLib/hero_juggernaut.lua<br>bots/BotLib/hero_life_stealer.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_riki.lua<br>bots/BotLib/hero_sand_king.lua | 1933 |
| `J.GetAttackProDelayTime` | bot, nCreep | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_silencer.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua<br>bots/mode_laning_generic.lua | 1956 |
| `J.GetCreepAttackActivityWillRealDamage` | nUnit, nTime | — | sim | — | 2023 |
| `J.GetCreepAttackProjectileWillRealDamage` | nUnit, nTime | — | sim | bots/mode_team_roam_generic.lua | 2084 |
| `J.GetTotalAttackWillRealDamage` | nUnit, nTime | — | sim | bots/BotLib/hero_silencer.lua | 2109 |
| `J.GetAttackProjectileDamageByRange` | nUnit, nRadius | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_leshrac.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_necrolyte.lua<br>bots/BotLib/hero_phantom_lancer.lua | 2116 |
| `J.GetCorrectLoc` | npcTarget, fDelay | — | sim | bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_earth_spirit.lua<br>bots/BotLib/hero_elder_titan.lua | 2134 |
| `J.GetDistanceFromLaneFront` | bot | — | sim | — | 2159 |
| `J.GetEscapeLoc` | — | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_dawnbreaker.lua<br>bots/BotLib/hero_earth_spirit.lua<br>bots/BotLib/hero_ember_spirit.lua<br>bots/BotLib/hero_faceless_void.lua | 2163 |
| `J.IsStuck2` | bot | — | sim | — | 2183 |
| `J.IsStuck` | bot | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_broodmother.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_earth_spirit.lua | 2202 |
| `J.IsExistInTable` | u, tUnit | — | sim | bots/BotLib/hero_medusa.lua<br>bots/FunLib/aba_item.lua | 2226 |
| `J.CombineTwoTable` | tableA, tableB | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_jakiro.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_riki.lua | 2241 |
| `J.GetInvUnitInLocCount` | bot, nRadius, nFindRadius, vLocation, pierceImmune | — | sim | bots/BotLib/hero_bloodseeker.lua<br>bots/BotLib/hero_medusa.lua<br>bots/FunLib/rubick_hero/bloodseeker.lua | 2255 |
| `J.GetInLocLaneCreepCount` | bot, nRadius, nFindRadius, vLocation | — | sim | bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_silencer.lua<br>bots/BotLib/hero_sniper.lua | 2274 |
| `J.GetInvUnitCount` | pierceImmune, unitList | — | sim | bots/BotLib/hero_zuus.lua | 2291 |
| `J.HasHealingItem` | bot | — | sim | bots/mode_roam_generic.lua | 2310 |
| `J.ShouldGoFarmDuringLaning` | bot | — | sim | bots/mode_laning_generic.lua | 2316 |
| `J.GetDistanceFromEnemyFountain` | bot | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_drow_ranger.lua<br>bots/FunLib/rubick_hero/arc_warden.lua<br>bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua | 2330 |
| `J.GetDistanceFromAllyFountain` | bot | — | sim | bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_riki.lua | 2340 |
| `J.GetDistanceFromAncient` | bot, bEnemy | — | sim | bots/FunLib/aba_special_units.lua<br>bots/FunLib/utils.lua<br>bots/mode_laning_generic.lua<br>bots/mode_retreat_generic.lua<br>typescript/bots/FunLib/utils.ts | 2350 |
| `J.GetAroundTargetAllyHeroCount` | target, nRadius | — | sim | bots/BotLib/hero_necrolyte.lua<br>bots/ability_item_usage_generic.lua | 2361 |
| `J.GetAroundTargetOtherAllyHeroCount` | bot, target, nRadius | — | sim | bots/ability_item_usage_generic.lua | 2370 |
| `J.GetAllyCreepNearLoc` | bot, vLoc, nRadius | — | sim | — | 2384 |
| `J.GetAllyUnitCountAroundEnemyTarget` | bot, target, nRadius | — | sim | bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_silencer.lua<br>bots/FunLib/rubick_hero/crystal_maiden.lua | 2404 |
| `J.GetNearbyHeroes` | bot, nRadius, bEnemy, bBotMode | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 2438 |
| `J.GetAroundBotUnitList` | bot, nRadius, bEnemy | — | sim | bots/BotLib/hero_bounty_hunter.lua<br>bots/FunLib/rubick_hero/bounty_hunter.lua | 2488 |
| `J.GetLocationToLocationDistance` | fLoc, sLoc | — | sim | bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_centaur.lua<br>bots/BotLib/hero_elder_titan.lua<br>bots/BotLib/hero_muerta.lua | 2515 |
| `J.GetUnitTowardDistanceLocation` | bot, towardTarget, nDistance | — | sim | bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_pugna.lua<br>bots/BotLib/hero_riki.lua<br>bots/BotLib/hero_sand_king.lua | 2527 |
| `J.GetLocationTowardDistanceLocation` | bot, towardLocation, nDistance | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_pugna.lua<br>bots/BotLib/hero_riki.lua | 2537 |
| `J.GetFaceTowardDistanceLocation` | bot, nDistance | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_juggernaut.lua<br>bots/BotLib/hero_kunkka.lua<br>bots/BotLib/hero_nevermore.lua<br>bots/BotLib/hero_phantom_lancer.lua | 2547 |
| `J.SetBotPing` | vLoc | — | sim | — | 2558 |
| `J.SetBotPrint` | sMessage, vLoc, bReport, bPing | — | sim | bots/BotLib/hero_silencer.lua | 2565 |
| `J.SetReportMotive` | bDebugFile, sMotive | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_death_prophet.lua | 2587 |
| `J.GetCastLocation` | bot, npcTarget, nCastRange, nRadius | — | sim | bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_death_prophet.lua<br>bots/BotLib/hero_legion_commander.lua<br>bots/BotLib/hero_queenofpain.lua<br>bots/BotLib/hero_silencer.lua | 2605 |
| `J.GetDelayCastLocation` | bot, npcTarget, nCastRange, nRadius, nTime | — | sim | bots/BotLib/hero_bloodseeker.lua<br>bots/BotLib/hero_lina.lua<br>bots/BotLib/hero_lion.lua<br>bots/BotLib/hero_pugna.lua<br>bots/BotLib/hero_riki.lua | 2641 |
| `J.GetOne` | number | — | sim | bots/BotLib/hero_silencer.lua | 2661 |
| `J.GetTwo` | number | — | sim | — | 2668 |
| `J.SetQueueToInvisible` | bot | — | sim | bots/BotLib/hero_bane.lua<br>bots/FunLib/rubick_hero/bane.lua | 2675 |
| `J.SetQueueSwitchPtToINT` | bot | — | sim | bots/mode_farm_generic.lua | 2720 |
| `J.SetQueueUseSoulRing` | bot | — | sim | — | 2740 |
| `J.SetQueuePtToINT` | bot, bSoulRingUsed | — | sim | bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 2761 |
| `J.IsPTReady` | bot, status | — | sim | bots/mode_farm_generic.lua | 2778 |
| `J.ShouldSwitchPTStat` | bot, pt | — | sim | bots/ability_item_usage_generic.lua | 2811 |
| `J.IsOtherAllysTarget` | unit | — | sim | bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_largo.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_mirana.lua | 2837 |
| `J.IsAllysTarget` | unit | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_shadow_shaman.lua | 2861 |
| `J.ToNearest500` | num | — | sim | — | 2881 |
| `J.ToNearest1000` | num | — | sim | — | 2886 |
| `J.IsKeyWordUnit` | keyWord, uUnit | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_bounty_hunter.lua | 2890 |
| `J.IsHumanPlayer` | nUnit | — | sim | bots/ability_item_usage_generic.lua | 2901 |
| `J.IsValid` | nTarget | — | sim | bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 2908 |
| `J.IsValidTarget` | nTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 2921 |
| `J.IsValidHero` | nTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 2926 |
| `J.IsValidBuilding` | nTarget | — | sim | bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_death_prophet.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_drow_ranger.lua | 2930 |
| `J.IsRoshan` | nTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_arc_warden.lua | 2934 |
| `J.IsMoving` | bot | — | sim | bots/BotLib/hero_dark_willow.lua<br>bots/BotLib/hero_kunkka.lua<br>bots/BotLib/hero_lone_druid.lua<br>bots/BotLib/hero_lone_druid_bear.lua<br>bots/BotLib/hero_muerta.lua | 2945 |
| `J.IsRunning` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_batrider.lua | 2960 |
| `J.IsAttacking` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_arc_warden.lua | 2969 |
| `J.IsChasingTarget` | bot, nTarget | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_bounty_hunter.lua | 2988 |
| `J.IsRealInvisible` | bot | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua | 3003 |
| `J.GetModifierTime` | bot, sModifierName | — | sim | bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_largo.lua | 3025 |
| `J.GetModifierCount` | bot, sModifierName | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_lion.lua<br>bots/BotLib/hero_nevermore.lua<br>bots/BotLib/hero_primal_beast.lua<br>bots/BotLib/hero_shadow_demon.lua | 3043 |
| `J.GetUniqueModifierCount` | bot, sModifierName | — | sim | bots/BotLib/hero_oracle.lua | 3061 |
| `J.GetRemainStunTime` | bot | — | sim | bots/BotLib/hero_mirana.lua | 3081 |
| `J.IsTeamActivityCount` | bot, nCount | — | sim | bots/mode_farm_generic.lua | 3099 |
| `J.GetSpecialModeAllies` | bot, nDistance, nMode | — | sim | bots/BotLib/hero_mars.lua<br>bots/BotLib/hero_phoenix.lua<br>bots/BotLib/hero_windrunner.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_team_roam_generic.lua | 3119 |
| `J.GetSpecialModeAlliesCount` | nMode | — | sim | — | 3141 |
| `J.GetTeamFightLocation` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_centaur.lua<br>bots/BotLib/hero_chen.lua<br>bots/BotLib/hero_dark_willow.lua | 3150 |
| `J.GetTeamFightAlliesCount` | bot | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_silencer.lua | 3179 |
| `J.GetCenterOfUnits` | nUnits | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_beastmaster.lua | 3200 |
| `J.GetMostFarmLaneDesire` | bot | — | sim | bots/BotLib/hero_tinker.lua<br>bots/ability_item_usage_generic.lua | 3225 |
| `J.GetMostDefendLaneDesire` | — | — | sim | bots/BotLib/hero_furion.lua<br>bots/mode_farm_generic.lua<br>bots/mode_team_roam_generic.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 3250 |
| `J.GetDefendLaneDesire` | lane | — | sim | bots/FunLib/aba_defend.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/ts_libs/dota/globals.d.ts | 3274 |
| `J.IsT3TowerDown` | team, lane | — | sim | — | 3283 |
| `J.IsPingCloseToValidTower` | nTeam, ping, nRadius, fInterval | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/aba_push.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 3293 |
| `J.IsRoshanCloseToChangingSides` | — | — | sim | bots/ability_item_usage_generic.lua<br>bots/mode_roshan_generic.lua | 3331 |
| `J.GetMostPushLaneDesire` | — | — | sim | bots/mode_team_roam_generic.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 3335 |
| `J.GetClosestAlly` | bot, nRadius | — | sim | bots/mode_team_roam_generic.lua | 3355 |
| `J.GetNearestLaneFrontLocation` | nUnitLoc, bEnemy, fDeltaFromFront | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/FunLib/rubick_hero/arc_warden.lua<br>bots/ability_item_usage_generic.lua | 3373 |
| `J.GetAttackableWeakestUnit` | bot, nRadius, bHero, bEnemy | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_chen.lua<br>bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_lich.lua | 3400 |
| `J.GetAttackableWeakestUnitFromList` | bot, unitList | — | sim | bots/mode_roam_generic.lua | 3412 |
| `J.CannotBeKilled` | bot, botTarget | — | sim | bots/BotLib/hero_dazzle.lua | 3453 |
| `J.CanIgnoreLowHp` | bot | — | sim | bots/mode_team_roam_generic.lua | 3465 |
| `J.ScoreEnemyTarget` | bot, enemy, alliesNearby | — | sim | — | 3477 |
| `J.GetBestTeamTarget` | bot, enemyHeroes, allyHeroes | — | sim | — | 3562 |
| `J.CanBeAttacked` | unit | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_broodmother.lua | 3600 |
| `J.GetHP` | unit | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 3627 |
| `J.GetEffectiveHP` | bot | — | sim | — | 3638 |
| `J.GetMP` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_batrider.lua | 3660 |
| `J.GetAllyList` | bot, nRadius | — | sim | bots/BotLib/hero_sven.lua<br>bots/ability_item_usage_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_team_roam_generic.lua | 3668 |
| `J.GetAllyCount` | bot, nRadius | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_razor.lua<br>bots/ability_item_usage_generic.lua<br>bots/mode_farm_generic.lua | 3690 |
| `J.GetAroundEnemyHeroList` | nRadius | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_ember_spirit.lua | 3699 |
| `J.GetAroundCreepList` | nRadius, bEnemy, bNeutral, bLaneCreep | — | sim | — | 3708 |
| `J.GetAroundBuildingList` | nRadius, bEnemy, bTower, bShrine, bFiller, bBarrack, bAcient | — | sim | — | 3729 |
| `J.GetEnemyList` | bot, nRadius | — | sim | bots/BotLib/hero_chaos_knight.lua<br>bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_jakiro.lua<br>bots/BotLib/hero_kunkka.lua<br>bots/BotLib/hero_lich.lua | 3746 |
| `J.GetEnemyCount` | bot, nRadius | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_medusa.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_razor.lua<br>bots/ability_item_usage_generic.lua | 3767 |
| `J.ConsiderTarget` | — | — | sim | bots/BotLib/hero_luna.lua<br>bots/BotLib/hero_medusa.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_nevermore.lua<br>bots/BotLib/hero_sniper.lua | 3775 |
| `J.IsHaveAegis` | bot | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_lina.lua | 3802 |
| `J.DoesTeamHaveAegis` | — | — | sim | bots/FunLib/global_cache.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/global_cache.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 3806 |
| `J.GetCoresAverageNetworth` | — | — | sim | bots/FunLib/override_generic/mode_laning_generic.lua<br>bots/mode_laning_generic.lua<br>bots/mode_side_shop_generic.lua | 3828 |
| `J.GetCoresMaxNetworth` | — | — | sim | — | 3851 |
| `J.IsLocHaveTower` | nRadius, bEnemy, nLoc | — | sim | bots/ability_item_usage_generic.lua | 3874 |
| `J.GetNearbyLocationToTp` | nLoc | — | sim | bots/BotLib/hero_tinker.lua<br>bots/ability_item_usage_generic.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 3899 |
| `J.IsEnemyFacingUnit` | bot, nRadius, nDegrees | — | sim | bots/ability_item_usage_generic.lua | 3945 |
| `J.IsAllyFacingUnit` | bot, nRadius, nDegrees | — | sim | — | 3965 |
| `J.IsEnemyTargetUnit` | nUnit, nRadius | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_zuus.lua | 3986 |
| `J.IsCastingUltimateAbility` | bot | — | sim | bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_centaur.lua<br>bots/BotLib/hero_dark_willow.lua<br>bots/BotLib/hero_dawnbreaker.lua<br>bots/BotLib/hero_earth_spirit.lua | 4004 |
| `J.IsInAllyArea` | bot | — | sim | bots/mode_farm_generic.lua | 4021 |
| `J.IsInEnemyArea` | bot | — | sim | bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_sven.lua<br>bots/BotLib/hero_templar_assassin.lua<br>bots/FunLib/rubick_hero/bounty_hunter.lua | 4036 |
| `J.IsAnyAllyHeroSurroundedByManyAllies` | — | — | sim | — | 4051 |
| `J.IsAllyHeroAroundLocation` | vLoc, nRadius | — | sim | — | 4068 |
| `J.IsEnemyHeroAroundLocation` | vLoc, nRadius | — | sim | bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/ability_item_usage_generic.lua | 4086 |
| `J.GetLastSeenEnemiesNearLoc` | vLoc, nRadius | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/mode_farm_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_side_shop_generic.lua | 4113 |
| `J.GetNumOfAliveHeroes` | bEnemy | — | sim | bots/BotLib/hero_mirana.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_queenofpain.lua<br>bots/BotLib/hero_riki.lua<br>bots/FunLib/global_cache.lua | 4140 |
| `J.GetNumOfHeroesNearLocation` | bEnemy, location, distance | — | sim | — | 4162 |
| `J.GetHeroesNearLocation` | bEnemy, location, distance | — | sim | bots/BotLib/hero_elder_titan.lua<br>bots/BotLib/hero_invoker.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 4174 |
| `J.GetAverageLevel` | bEnemy | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/aba_defend.ts | 4187 |
| `J.GetNumOfTeamTotalKills` | bEnemy | — | sim | bots/ability_item_usage_generic.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/aba_push.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 4210 |
| `J.IsEarlyGame` | — | — | sim | bots/BotLib/hero_chaos_knight.lua<br>bots/BotLib/hero_morphling.lua<br>bots/FunLib/aba_ward_utility.lua<br>bots/FunLib/global_cache.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua | 4230 |
| `J.IsMidGame` | — | — | sim | bots/BotLib/hero_chaos_knight.lua<br>bots/FunLib/global_cache.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/global_cache.ts | 4237 |
| `J.IsLateGame` | — | — | sim | bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_mars.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua | 4244 |
| `J.DotProduct` | A, B | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_marci.lua<br>bots/BotLib/hero_mars.lua | 4251 |
| `J.ConsiderForMkbDisassembleMask` | bot | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_medusa.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_razor.lua<br>bots/BotLib/hero_sniper.lua | 4255 |
| `J.HasNotActionLast` | nCD, nNumber | — | sim | bots/mode_farm_generic.lua | 4325 |
| `J.GetCastDelay` | bot, unit, nPointTime, nProjectSpeed | — | sim | — | 4340 |
| `J.CanBreakTeleport` | bot, unit, nPointTime, nProjectSpeed | — | sim | — | 4352 |
| `J.CanBeCast` | ability | — | sim | bots/BotLib/hero_nyx_assassin.lua | 4365 |
| `J.CanSpamSpell` | bot, manaCost | — | sim | bots/BotLib/hero_tiny.lua | 4369 |
| `J.GetProperCastRange` | bIgnore, hUnit, abilityCR | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_brewmaster.lua | 4379 |
| `J.GetLowestHPUnit` | tUnits, bIgnoreImmune | — | sim | — | 4394 |
| `J.AllowedToSpam` | bot, manaCost | — | sim | bots/BotLib/hero_ember_spirit.lua | 4409 |
| `J.CountVulnerableUnit` | tUnits, locAOE, nRadius, nUnits | — | sim | — | 4413 |
| `J.GetProperLocation` | hUnit, nDelay | — | sim | — | 4426 |
| `J.CountNotStunnedUnits` | tUnits, locAOE, nRadius, nUnits | — | sim | bots/BotLib/hero_snapfire.lua | 4433 |
| `J.CountInvUnits` | pierceImmune, units | — | sim | — | 4446 |
| `J.GetMostHPPercent` | listUnits, magicImmune | — | sim | bots/BotLib/hero_terrorblade.lua | 4458 |
| `J.HasAghanimsShard` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_earth_spirit.lua<br>bots/BotLib/hero_pugna.lua | 4474 |
| `J.GetCanBeKilledUnit` | units, nDamage, nDmgType, magicImmune | — | sim | bots/BotLib/hero_earth_spirit.lua | 4478 |
| `J.GetClosestUnit` | units | — | sim | bots/BotLib/hero_earth_spirit.lua | 4491 |
| `J.IsModeTurbo` | — | — | sim | bots/BotLib/hero_alchemist.lua<br>bots/FunLib/aba_site.lua<br>bots/FunLib/rubick_hero/alchemist.lua<br>bots/FunLib/utils.lua<br>bots/ability_item_usage_generic.lua | 4499 |
| `J.IsCore` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_chen.lua | 4515 |
| `J.IsPosxHuman` | x | — | sim | bots/mode_laning_generic.lua | 4520 |
| `J.GetCoresTotalNetworth` | — | — | sim | — | 4534 |
| `J.GetPosition` | bot | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_item.lua<br>bots/FunLib/aba_role.lua<br>bots/FunLib/aba_site.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 4542 |
| `GetEffectiveHealthFromArmor` | nHealth, fArmor | — | não | — | 4554 |
| `GetHealthMultiplier` | hUnit | — | não | — | 4559 |
| `J.WeAreStronger` | bot, nRadius | — | sim | bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_earth_spirit.lua<br>bots/BotLib/hero_ember_spirit.lua<br>bots/BotLib/hero_enchantress.lua<br>bots/BotLib/hero_grimstroke.lua | 4581 |
| `J.CanCastAbilitySoon` | ability, fTime | — | sim | — | 4686 |
| `J.GetManaThreshold` | bot, nManaCost, hAbilityList | — | sim | bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_largo.lua<br>bots/BotLib/hero_life_stealer.lua | 4706 |
| `J.CheckLoneDruid` | — | — | sim | bots/mode_farm_generic.lua | 4741 |
| `J.RandomForwardVector` | length | — | sim | bots/FunLib/aba_defend.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 4756 |
| `J.GetUnitWithMinDistanceToLoc` | hUnit, hUnits, cUnits, fMinDist, vLoc | — | sim | — | 4773 |
| `J.GetUnitWithMaxDistanceToLoc` | hUnit, hUnits, cUnits, fMinDist, vLoc | — | sim | — | 4791 |
| `J.GetFurthestUnitToLocationFrommAll` | hUnit, nRange, vLoc | — | sim | bots/BotLib/hero_tiny.lua | 4809 |
| `J.GetClosestUnitToLocationFrommAll` | hUnit, nRange, vLoc | — | sim | — | 4830 |
| `J.GetClosestUnitToLocationFrommAll2` | hUnit, nRange, vLoc | — | sim | bots/BotLib/hero_tiny.lua | 4851 |
| `J.CheckTimeOfDay` | — | — | sim | bots/BotLib/hero_lycan.lua<br>bots/BotLib/hero_night_stalker.lua<br>bots/ability_item_usage_generic.lua<br>bots/mode_roshan_generic.lua | 4872 |
| `J.GetArmorReducers` | hero | — | sim | — | 4882 |
| `J.IsRoshanAlive` | — | — | sim | bots/ability_item_usage_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roshan_generic.lua | 4924 |
| `J.HasEnoughDPSForRoshan` | heroes | — | sim | bots/mode_roshan_generic.lua | 4939 |
| `J.IsNotSelf` | bot, ally | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_rattletrap.lua<br>bots/BotLib/hero_spectre.lua<br>bots/BotLib/hero_winter_wyvern.lua | 4969 |
| `J.IsThereNonSelfCoreNearby` | nRadius | — | sim | bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_earthshaker.lua<br>bots/BotLib/hero_grimstroke.lua<br>bots/BotLib/hero_hoodwink.lua<br>bots/BotLib/hero_kez.lua | 4978 |
| `J.GetAliveAllyCoreCount` | — | — | sim | bots/mode_side_shop_generic.lua | 4998 |
| `J.GetStrongestUnit` | nRange, hUnit, bEnemy, bMagicImune, fTime | — | sim | bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_enchantress.lua<br>bots/BotLib/hero_grimstroke.lua<br>bots/BotLib/hero_gyrocopter.lua | 5013 |
| `J.GetStrongestEnemyHero` | enemies | — | sim | bots/FunLib/minion_lib/primal_split.lua | 5035 |
| `J.GetDistance` | s, t | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_mars.lua<br>bots/BotLib/hero_rattletrap.lua<br>bots/BotLib/hero_techies.lua<br>bots/BotLib/hero_tinker.lua | 5050 |
| `J.IsHeroBetweenMeAndLocation` | hSource, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5054 |
| `J.IsEnemyBetweenMeAndLocation` | hSource, vLoc, nRadius | — | sim | bots/BotLib/hero_magnataur.lua | 5083 |
| `J.IsHeroBetweenMeAndTarget` | hSource, hTarget, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5102 |
| `J.IsCreepBetweenMeAndLocation` | hSource, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5129 |
| `J.IsUnitBetweenMeAndLocation` | hSource, hTarget, vTargetLoc, nRadius | — | sim | bots/BotLib/hero_pudge.lua<br>bots/BotLib/hero_rattletrap.lua<br>bots/BotLib/hero_ringmaster.lua | 5152 |
| `J.IsNonSiegeCreepBetweenMeAndLocation` | hSource, vLoc, nRadius | — | sim | — | 5173 |
| `J.IsThereCoreNearby` | nRadius | — | sim | bots/BotLib/hero_jakiro.lua<br>bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_morphling.lua<br>bots/BotLib/hero_pudge.lua<br>bots/BotLib/hero_venomancer.lua | 5202 |
| `J.GetClosestCore` | bot, nRadius | — | sim | bots/mode_team_roam_generic.lua | 5218 |
| `J.IsCreepBetweenMeAndTarget` | hSource, hTarget, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5237 |
| `J.IsAllyHeroBetweenMeAndTarget` | hSource, hTarget, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5325 |
| `J.DidEnemyCastAbility` | — | — | sim | bots/BotLib/hero_dark_willow.lua | 5376 |
| `J.GetWeakestUnit` | nEnemyUnits | — | sim | bots/BotLib/hero_dark_willow.lua<br>bots/FunLib/minion_lib/primal_split.lua | 5414 |
| `J.HasInvisibilityOrItem` | npcEnemy | — | sim | bots/ability_item_usage_generic.lua | 5418 |
| `J.HasEnemyIceSpireNearby` | bot, nRange | — | sim | bots/mode_roam_generic.lua | 5433 |
| `J.AnyAllyAffectedByChainFrost` | bot, nRange | — | sim | bots/mode_roam_generic.lua | 5451 |
| `J.AdjustLocationWithOffset` | vLoc, offset, target | — | sim | — | 5471 |
| `J.AdjustLocationWithOffsetTowardsFountain` | loc, distance | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/global_cache.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 5483 |
| `J.IsInLaningPhase` | — | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua | 5487 |
| `J.IsTormentor` | nTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_arc_warden.lua | 5502 |
| `J.IsDoingTormentor` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 5510 |
| `J.IsLocationInChrono` | loc | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_broodmother.lua<br>bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_faceless_void.lua | 5514 |
| `J.IsLocationInBlackHole` | loc | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_broodmother.lua<br>bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_invoker.lua | 5540 |
| `J.IsEnemyChronosphereInLocation` | loc | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_phoenix.lua<br>bots/BotLib/hero_primal_beast.lua<br>bots/BotLib/hero_windrunner.lua<br>bots/mode_roam_generic.lua | 5556 |
| `J.IsEnemyBlackHoleInLocation` | loc | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_phoenix.lua<br>bots/BotLib/hero_primal_beast.lua<br>bots/BotLib/hero_windrunner.lua<br>bots/mode_roam_generic.lua | 5572 |
| `J.IsLocationInArena` | loc, radius | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_mars.lua<br>bots/BotLib/hero_rattletrap.lua<br>bots/BotLib/hero_undying.lua | 5589 |
| `J.GetMeepos` | — | — | sim | bots/BotLib/hero_meepo.lua | 5616 |
| `J.IsMeepoClone` | hero | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_life_stealer.lua<br>bots/BotLib/hero_marci.lua | 5632 |
| `J.DoesSomeoneHaveModifier` | nUnitList, modifierName | — | sim | bots/BotLib/hero_phoenix.lua | 5660 |
| `J.NumHumanBotPlayersInTeam` | — | — | sim | bots/FunLib/aba_push.lua<br>bots/FunLib/aba_role.lua<br>bots/FunLib/utils.lua<br>bots/mode_farm_generic.lua<br>bots/mode_laning_generic.lua | 5674 |
| `J.GetEnemiesAroundAncient` | bot, nRadius | — | sim | bots/FunLib/override_generic/mode_laning_generic.lua<br>bots/mode_laning_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_side_shop_generic.lua | 5689 |
| `J.DoesUnitHaveTemporaryBuff` | hUnit | — | sim | bots/mode_side_shop_generic.lua | 5693 |
| `J.GetEnemiesAroundLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_invoker.lua<br>bots/FunLib/aba_push.lua<br>bots/ability_item_usage_generic.lua<br>typescript/bots/FunLib/aba_push.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 5711 |
| `J.GetInventoryNetworth` | — | — | sim | bots/FunLib/global_cache.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/global_cache.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 5780 |
| `J.FindEnemyUnit` | name | — | sim | bots/mode_roam_generic.lua | 5829 |
| `J.GetHumanPing` | — | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/utils.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_roshan_generic.lua | 5842 |
| `J.IsStaleARDMHero` | cachedBot, cachedName | — | sim | bots/ability_item_usage_generic.lua<br>bots/item_purchase_generic.lua | 5866 |
| `J.ModeAnnounce` | bot, locKey, cooldown | — | sim | bots/mode_assemble_generic.lua<br>bots/mode_roshan_generic.lua | 5895 |
| `J.HasAbility` | bot, abilityName | — | sim | bots/BotLib/hero_brewmaster.lua<br>bots/FretBots/DataTables.lua | 5907 |
| `J.IsHumanInLoc` | vLoc, nRadius | — | sim | — | 5921 |
| `J.GetCurrentRoshanLocation` | — | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_dark_seer.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_furion.lua | 5938 |
| `J.GetTormentorLocation` | team | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_dark_seer.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_furion.lua | 5948 |
| `J.GetTormentorWaitingLocation` | team | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/global_cache.lua<br>bots/mode_side_shop_generic.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/global_cache.ts | 5958 |
| `J.IsClosestToDustLocation` | bot, loc | — | sim | bots/ability_item_usage_generic.lua | 5969 |
| `J.GetXUnitsTowardsLocation2` | iLoc, tLoc, nUnits | — | sim | bots/ability_item_usage_generic.lua | 6000 |
| `J.IsUnitWillGoInvisible` | unit | — | sim | bots/ability_item_usage_generic.lua | 6005 |
| `J.HasInvisCounterBuff` | unit | — | sim | bots/ability_item_usage_generic.lua | 6023 |
| `J.GetUnderlordPortal` | — | — | sim | — | 6037 |
| `J.GetTotalEstimatedDamageToTarget` | nUnits, target | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_life_stealer.lua<br>bots/BotLib/hero_mars.lua | 6067 |
| `J.GetAliveCoreCount` | nEnemy | — | sim | bots/FunLib/global_cache.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/global_cache.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 6083 |
| `J.GetEnemyCountInLane` | lane | — | sim | bots/mode_roam_generic.lua | 6109 |
| `J.GetAllyCountInLane` | lane, nRadius | — | sim | — | 6135 |
| `J.GetManaAfter` | manaCost | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_brewmaster.lua | 6152 |
| `J.GetHealthAfter` | hpCost | — | sim | bots/BotLib/hero_enigma.lua<br>bots/ability_item_usage_generic.lua | 6156 |
| `J.GetCreepListAroundTargetCanKill` | target, nRadius, damage, bEnemy, bNeutral, bLaneCreep | — | sim | bots/BotLib/hero_tinker.lua | 6161 |
| `J.GetPushTPLocation` | nLane | — | sim | bots/BotLib/hero_tinker.lua<br>bots/ability_item_usage_generic.lua | 6232 |
| `J.GetDefendTPLocation` | nLane | — | sim | bots/BotLib/hero_tinker.lua<br>bots/ability_item_usage_generic.lua | 6241 |
| `J.GetRandomLocationWithinDist` | sLoc, minDist, maxDist | — | sim | bots/BotLib/hero_techies.lua<br>bots/BotLib/hero_tinker.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/minion_lib/illusions.lua<br>typescript/bots/FunLib/aba_push.ts | 6245 |
| `J.GetHeroCountAttackingTarget` | nUnits, target | — | sim | bots/BotLib/hero_chen.lua<br>bots/FunLib/rubick_hero/chen.lua | 6253 |
| `J.GetHighestRightClickDamageHero` | nUnits | — | sim | — | 6271 |
| `J.IsBigCamp` | nUnits | — | sim | bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_viper.lua<br>bots/FunLib/rubick_hero/clinkz.lua | 6291 |
| `J.GetETAWithAcceleration` | dist, speed, accel | — | sim | bots/BotLib/hero_techies.lua | 6309 |
| `J.GetTechiesMines` | — | — | sim | — | 6313 |
| `J.GetTechiesMinesInLoc` | loc, nRadius | — | sim | bots/BotLib/hero_techies.lua | 6328 |
| `J.CheckBitfieldFlag` | bitfield, flag | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_techies.lua<br>bots/FunLib/minion_lib/minion_with_skill.lua | 6344 |
| `J.GetPowerCogsCountInLoc` | loc, nRadius | — | sim | bots/FunLib/aba_special_units.lua | 6348 |
| `J.HasPowerTreads` | bot | — | sim | bots/BotLib/hero_luna.lua<br>bots/BotLib/hero_viper.lua | 6363 |
| `J.GetLanePartner` | bot | — | sim | bots/item_purchase_generic.lua | 6375 |
| `J.IsEnemyHero` | hero | — | sim | — | 6397 |
| `J.AddAvoidanceZone` | locationR, durationSec | — | sim | — | 6409 |
| `J.GetClosestAllyHero` | bot | — | sim | — | 6422 |
| `J.hasValue` | tab, val | — | sim | — | 6441 |
| `resetBotIdleState` | bot, botState, now | — | não | — | 6456 |
| `J.CheckBotIdleState` | — | — | sim | bots/mode_team_roam_generic.lua | 6463 |
| `J.IsBotIdleRecoveryPending` | — | — | sim | bots/mode_team_roam_generic.lua | 6529 |
| `J.ExecuteBotIdleRecovery` | — | — | sim | bots/mode_team_roam_generic.lua | 6537 |
| `J.AreTreesBetween` | bot, loc, r | — | sim | bots/BotLib/hero_shredder.lua | 6584 |
| `J.VectorTowards` | vStart, vTowards, nDistance | — | sim | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/ability_item_usage_generic.lua | 6621 |
| `J.VectorAway` | vStart, vTowards, nDistance | — | sim | bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_keeper_of_the_light.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 6626 |
| `J.GetAngleFromDotProduct` | dot | — | sim | — | 6631 |
| `J.IsUnitTargetedByTower` | hUnit, bTeam | — | sim | bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_largo.lua | 6635 |
| `J.GetBestRetreatTree` | bot, nCastRange | — | sim | bots/BotLib/hero_shredder.lua | 6648 |
| `J.GetBestTree` | bot, enemyLoc, enemy, nCastRange, hitRadios | — | sim | bots/BotLib/hero_shredder.lua | 6678 |
| `J.GetUltLoc` | bot, target, nManaCost, nCastRange, s | — | sim | bots/BotLib/hero_shredder.lua | 6718 |
| `J.ShouldChaseForKill` | bot, target | — | sim | bots/mode_farm_generic.lua<br>bots/mode_laning_generic.lua<br>bots/mode_roam_generic.lua | 6757 |
| `J.GetSafeNeutralCreeps` | bot, radius | — | sim | bots/mode_farm_generic.lua<br>bots/mode_laning_generic.lua | 6781 |

## `bots/mode_assemble_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 17 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua | 51 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 56 |

## `bots/mode_assemble_with_humans_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 5 |

## `bots/mode_attack_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `IsValidUnit` | hUnit | — | não | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_axe.lua | 34 |
| `Generic.OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 38 |
| `Generic.OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua | 39 |
| `GetActualDesire` | nDesire | — | não | bots/FunLib/override_generic/mode_attack_generic.lua | 44 |
| `Generic.GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 51 |
| `Generic.Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 173 |
| `dispatch` | source, priority, intent | — | não | bots/FunLib/override_generic/mode_attack_generic.lua | 192 |
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 278 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 279 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 280 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua | 281 |
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 283 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 284 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 285 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua | 286 |

## `bots/mode_defend_tower_bot_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 10 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 11 |

## `bots/mode_defend_tower_mid_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 10 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 11 |

## `bots/mode_defend_tower_top_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 10 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 11 |

## `bots/mode_farm_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 60 |
| `GetDesireHelper` | — | — | não | bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_secret_shop_generic.lua | 69 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 532 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_outpost_generic.lua | 536 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 546 |
| `X.IsNearLaneFront` | bot | — | não | bots/BotLib/hero_skeleton_king.lua | 959 |
| `X.IsUnitAroundLocation` | vLoc, nRadius | — | não | bots/mode_rune_generic.lua | 973 |
| `X.CouldBlade` | bot, nLocation | — | não | — | 988 |
| `X.CouldBlink` | bot, nLocation | — | não | bots/mode_rune_generic.lua | 1025 |
| `X.IsLocCanBeSeen` | vLoc | — | não | — | 1102 |
| `PickOneAnnouncer` | — | — | não | bots/mode_laning_generic.lua | 1119 |
| `AnnounceMessages` | — | — | não | bots/mode_laning_generic.lua | 1131 |
| `X.ShouldRun` | bot | — | não | bots/mode_retreat_generic.lua | 1175 |
| `X.IsThereT3Detroyed` | — | — | não | — | 1436 |

## `bots/mode_laning_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 35 |
| `GetFurthestEnemyAttackRange` | enemyList | — | não | bots/FunLib/override_generic/mode_laning_generic.lua | 149 |
| `GetBestLastHitCreep` | hCreepList | — | não | bots/FunLib/override_generic/mode_laning_generic.lua | 163 |
| `GetBestDenyCreep` | hCreepList | — | não | — | 183 |
| `GetBestHarassTarget` | nEnemyList, nRange | — | não | — | 196 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 244 |
| `submit` | source, priority, intent | — | não | — | 248 |
| `PickOneAnnouncer` | — | — | não | bots/mode_farm_generic.lua | 386 |
| `AnnounceMessages` | — | — | não | bots/mode_farm_generic.lua | 397 |

## `bots/mode_outpost_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 18 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_secret_shop_generic.lua | 26 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 95 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 99 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 105 |
| `GetClosestOutpost` | — | — | não | — | 137 |
| `IsEnemyCloserToOutpostLoc` | opLoc, botDist | — | não | — | 157 |
| `IsSuitableToCaptureOutpost` | — | — | não | — | 180 |

## `bots/mode_push_tower_bot_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 7 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 11 |

## `bots/mode_push_tower_mid_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 7 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 11 |

## `bots/mode_push_tower_top_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 7 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 11 |

## `bots/mode_retreat_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `scanDroppedForAegis` | radius | — | não | — | 33 |
| `buildContext` | — | — | não | — | 44 |
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 120 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_secret_shop_generic.lua | 151 |
| `X.LowChanceToRun` | — | — | não | — | 430 |
| `X.GetUnitDesire` | nRadius | — | não | — | 450 |
| `X.RetreatWhenTowerTargetedDesire` | — | — | não | — | 489 |
| `X.ShouldRun` | — | — | não | bots/mode_farm_generic.lua | 520 |
| `X.ConsiderCompleteItem` | — | — | não | — | 766 |

## `bots/mode_retreat_generic_wip.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 14 |
| `CountNearByUnits` | bEnemy, range | — | não | — | 231 |

## `bots/mode_roam_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 55 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_secret_shop_generic.lua | 77 |
| `RoamDispatchIntent` | intent | — | não | — | 159 |
| `RoamMoveToLocation` | location | — | não | — | 168 |
| `RoamAttackUnit` | target, once | — | não | — | 175 |
| `RoamAttackMove` | location | — | não | — | 183 |
| `RoamUseAbilityOnEntity` | ability, target | — | não | — | 190 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 198 |
| `ThinkIndividualRoaming` | — | — | não | — | 232 |
| `DoTrample` | vLoc | — | não | — | 799 |
| `TrampleToBase` | — | — | não | — | 808 |
| `ThinkGeneralRoaming` | — | — | não | — | 814 |
| `GeneralReactToStackedDebuff` | enemyHeroName | — | não | — | 989 |
| `MoveAwayFromTarget` | target, keepDistance | — | não | — | 1002 |
| `ActualGankDesire` | — | — | não | — | 1012 |
| `SetupTwinGates` | — | — | não | — | 1028 |
| `ThinkActualGankingInLanes` | — | — | não | — | 1045 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_rune_generic.lua | 1086 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 1089 |
| `IsInHealthyState` | — | — | não | — | 1097 |
| `CheckLaneToGank` | botPosition | — | não | — | 1101 |
| `HasSufficientMana` | nMana | — | não | — | 1195 |
| `GetGateNearLane` | laneLoc | — | não | — | 1199 |
| `TinkerWaitInBaseAndHeal` | — | — | não | — | 1214 |
| `GetMortimerKissesTarget` | — | — | não | — | 1225 |
| `ConsiderUseTango` | — | — | não | — | 1262 |
| `ConsiderWaitInBaseToHeal` | — | — | não | — | 1298 |
| `ConsiderHeroMoveOutsideFountain` | — | — | não | — | 1340 |
| `CanBeAffectedByChainFrost` | — | — | não | — | 1372 |
| `ConsiderGeneralRoamingInConditions` | — | — | não | — | 1387 |
| `GetTargetEnemy` | unitName | — | não | — | 1672 |
| `CheckHighPriorityChannelAbility` | abilityName | — | não | — | 1693 |
| `<anon>` | — | — | não | — | 1701 |
| `<anon>` | — | — | não | — | 1705 |
| `<anon>` | — | — | não | — | 1709 |
| `<anon>` | — | — | não | — | 1713 |
| `<anon>` | — | — | não | — | 1717 |
| `<anon>` | — | — | não | — | 1721 |
| `<anon>` | — | — | não | — | 1731 |
| `<anon>` | — | — | não | — | 1743 |
| `<anon>` | — | — | não | — | 1747 |
| `<anon>` | — | — | não | — | 1774 |
| `<anon>` | — | — | não | — | 1786 |
| `<anon>` | — | — | não | — | 1790 |
| `<anon>` | — | — | não | — | 1798 |
| `<anon>` | — | — | não | — | 1802 |
| `<anon>` | — | — | não | — | 1824 |
| `<anon>` | — | — | não | — | 1839 |
| `<anon>` | — | — | não | — | 1851 |
| `<anon>` | — | — | não | — | 1870 |
| `<anon>` | — | — | não | — | 1881 |
| `<anon>` | — | — | não | — | 1892 |
| `<anon>` | — | — | não | — | 1903 |
| `<anon>` | — | — | não | — | 1914 |
| `<anon>` | — | — | não | — | 1917 |
| `<anon>` | — | — | não | — | 1927 |
| `<anon>` | — | — | não | — | 1938 |
| `<anon>` | — | — | não | — | 1975 |
| `<anon>` | — | — | não | — | 2010 |
| `<anon>` | — | — | não | — | 2026 |
| `<anon>` | — | — | não | — | 2038 |
| `<anon>` | — | — | não | — | 2050 |
| `<anon>` | — | — | não | — | 2066 |
| `<anon>` | — | — | não | — | 2079 |
| `<anon>` | — | — | não | — | 2091 |

## `bots/mode_roshan_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 23 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_secret_shop_generic.lua | 28 |

## `bots/mode_rune_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `IsHumanClaimingRune` | nRune | — | não | — | 27 |
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 61 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua | 236 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 243 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 251 |
| `X.InitRune` | — | — | não | — | 487 |
| `X.IsSuitableToPickRune` | — | — | não | — | 508 |
| `X.IsNearRune` | hUnit, nRadius | — | não | — | 526 |
| `X.GetBestRune` | — | — | não | — | 540 |
| `X.IsTheClosestAlly` | hUnit, vLocation | — | não | — | 572 |
| `X.IsThereAllyWithBottle` | vLocation, nRadius | — | não | — | 588 |
| `X.IsTherePosition` | nPos, nRuneLoc, nRadius | — | não | — | 602 |
| `X.IsPingedByHumanPlayer` | vLocation, nRadius | — | não | — | 621 |
| `X.IsPowerRune` | nRuneLoc | — | não | — | 642 |
| `X.IsMissing` | nRune | — | não | — | 657 |
| `X.IsEnemyPickRune` | nRune | — | não | — | 664 |
| `X.IsUnitAroundLocation` | vLoc, nRadius | — | não | bots/mode_farm_generic.lua | 682 |
| `X.GetScaledDesire` | nBase, nCurrDist, nMaxDist | — | não | — | 697 |
| `X.GetGoOutLocation` | — | — | não | — | 714 |
| `X.CouldBlink` | vLocation | — | não | bots/mode_farm_generic.lua | 738 |
| `X.IsTeamMustSaveRune` | nRune | — | não | — | 773 |
| `X.UpdateWisdom` | — | — | não | — | 790 |
| `X.GetCurrentWisdomTime` | — | — | não | — | 823 |
| `X.GetWisdomAlly` | vLocation | — | não | — | 831 |
| `X.GetWisdomDesire` | vLocation | — | não | — | 847 |
| `X.GetShrineOfWisdomTeam` | — | — | não | — | 870 |

## `bots/mode_secret_shop_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 19 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua | 27 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua | 82 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 86 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 90 |
| `X.HaveItemToSell` | — | — | não | — | 125 |
| `X.GetPreferedSecretShop` | — | — | não | — | 148 |
| `X.IsSuitableToBuy` | — | — | não | — | 163 |
| `X.IsStronger` | bot, enemy | — | não | — | 181 |

## `bots/mode_side_shop_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 25 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua | 33 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 293 |
| `X.IsTormentorAlive` | — | — | não | — | 391 |
| `X.IsEnoughAllies` | vLocation, nRadius | — | não | — | 413 |
| `X.GetClosestBot` | — | — | não | — | 437 |
| `X.IsTeamHealthy` | — | — | não | — | 457 |
| `X.IsGoodRighClickDamage` | — | — | não | — | 472 |
| `X.DidHumanPingedOrAtLocation` | — | — | não | — | 520 |

## `bots/mode_team_roam_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `SetStickyTarget` | t | — | não | — | 57 |
| `CapForLanePush` | desire | — | não | — | 68 |
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 76 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua | 94 |
| `X.GetLastHitCreep` | — | — | não | — | 340 |
| `HasModifierThatNeedToAvoidEffects` | — | — | não | — | 376 |
| `ConsiderHelpAlly` | — | — | não | — | 388 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua | 421 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 423 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 437 |
| `X.SupportFindTarget` | — | — | não | — | 512 |
| `X.CarryFindTarget` | — | — | não | — | 624 |
| `X.HasHumanAlly` | bot | — | não | — | 980 |
| `X.IsCreepTarget` | nUnit | — | não | — | 1006 |
| `X.IsValid` | u | — | não | bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 1038 |
| `X.GetAttackDamageToCreep` | bot | — | não | — | 1040 |
| `X.CanNotUseAttack` | b | — | não | — | 1057 |
| `X.WillBreakInvisible` | b | — | não | bots/ability_item_usage_generic.lua | 1063 |
| `X.CanBeAttacked` | unit | — | não | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_broodmother.lua | 1074 |
| `X.GetEnemyCourier` | b, nRadius | — | não | — | 1085 |
| `X.WeakestUnitExceptRangeCanBeAttacked` | bHero, bEnemy, nRange, nRadius, bot | — | não | — | 1102 |
| `X.GetNearbyLastHitCreep` | ignorAlly, bEnemy, nDamage, nRadius, bot | — | não | — | 1133 |
| `X.GetExceptRangeLastHitCreep` | bEnemy, nDamage, nRange, nRadius, bot | — | não | — | 1195 |
| `X.IsLastHitCreep` | nCreep, nDamage | — | não | — | 1219 |
| `X.GetLastHitHealth` | bot, nCreep | — | não | — | 1238 |
| `X.IsAllysTarget` | unit | — | não | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_shadow_shaman.lua | 1253 |
| `X.IsEnemysTarget` | unit | — | não | — | 1271 |
| `X.CanAttackTogether` | bot | — | não | — | 1285 |
| `X.GetMostDamageUnit` | nUnits | — | não | — | 1299 |
| `X.GetCanTogetherCount` | nAllies | — | não | — | 1319 |
| `X.IsOthersTarget` | nUnit | — | não | — | 1334 |
| `X.CanBeInVisible` | bot | — | não | — | 1379 |
| `X.UpdateCommonCamp` | creep, AvailableCamp | — | não | bots/mode_farm_generic.lua | 1415 |
| `X.ConsiderHelpWhenCoreIsTargeted` | — | — | não | — | 1433 |
| `X.IsModeSuitToHitCreep` | b | — | não | — | 1461 |
| `X.IsMostAttackDamage` | b | — | não | — | 1479 |
| `X.ShouldNotRetreat` | b | — | não | — | 1491 |
| `X.ShouldAttackTowerCreep` | b | — | não | — | 1553 |
| `ItemOpsDesire` | — | — | não | — | 1628 |
| `ItemOpsThink` | — | — | não | — | 1677 |
| `GoPickUpItem` | goPickItem | — | não | — | 1700 |
| `SwapSmokeSupport` | — | — | não | — | 1719 |
| `TrySwapInvItemForClarity` | — | — | não | — | 1742 |
| `TrySwapInvItemForFlask` | — | — | não | — | 1760 |
| `TrySwapInvItemForSmoke` | — | — | não | — | 1779 |
| `TrySwapInvItemForMoonshard` | — | — | não | — | 1798 |
| `TrySwapInvItemForCheese` | — | — | não | — | 1817 |
| `TrySwapInvItemForRefresherShard` | — | — | não | — | 1838 |
| `TrySellOrDropItem` | — | — | não | — | 1858 |
| `J.FindLeastExpensiveItemSlot` | — | — | sim | — | 1885 |

## `bots/mode_ward_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 24 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua | 33 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 102 |
| `X.IsSuitableToWard` | — | — | não | — | 191 |
| `X.IsIBecameTheTarget` | unitList | — | não | bots/BotLib/hero_techies.lua | 211 |
| `X.IsEnemyCloserToWardLocation` | vLocation | — | não | bots/BotLib/hero_techies.lua | 224 |

## `typescript/bots/FunLib/aba_defend.ts`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetScriptDirectory` | — | string | não | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 2 |
| `getDefendState` | bot: Unit | DefendBotState | não | bots/FunLib/aba_defend.lua | 49 |
| `_q` | v: Vector \| null \| undefined | string | não | bots/FunLib/aba_defend.lua | 74 |
| `_keyLoc` | v: Vector, r: number | string | não | bots/FunLib/aba_defend.lua | 77 |
| `_recentHeroCountNear` | loc: Vector, r: number, window | number | não | bots/FunLib/aba_defend.lua | 81 |
| `IsValidBuildingTarget` | unit: Unit \| null | unit is Unit | não | bots/FunLib/aba_defend.lua | 96 |
| `IsBaseThreatActive` | — | boolean | não | bots/FunLib/aba_defend.lua | 99 |
| `WeightedEnemiesAroundLocation` | vLoc: Vector, nRadius: number | number | não | bots/FunLib/aba_defend.lua | 104 |
| `GetHumanLanePressureLane` | — | Lane | null | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/aba_push.ts | 152 |
| `GetThreatenedLane` | — | Lane | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/aba_push.ts | 178 |
| `GetThreatenedBuilding` | lane: Lane | Unit | null | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/aba_push.ts | 249 |
| `IsLaneUnderActiveThreat` | lane: Lane | boolean | não | bots/FunLib/aba_defend.lua | 283 |
| `GetActiveDefendCommitLane` | bot: Unit | Lane | null | não | bots/FunLib/aba_defend.lua | 292 |
| `GetClosestAllyPos` | tPosList: number[], vLocation: Vector | number | não | bots/FunLib/aba_defend.lua | 313 |
| `GetFurthestBuildingOnLane` | lane: Lane | [Unit | any, number, number] | sim | bots/FunLib/aba_defend.lua | 336 |
| `GetFurthestBuildingOnLaneHelper` | lane: Lane | [Unit | any, number, number] | sim | bots/FunLib/aba_defend.lua | 349 |
| `IsThereNoTeammateTravelBootsDefender` | bot: Unit | boolean | não | bots/FunLib/aba_defend.lua | 415 |
| `ShouldDefend` | bot: Unit, hBuilding: Unit \| null, nRadius: number | boolean | sim | bots/FunLib/aba_defend.lua<br>bots/mode_team_roam_generic.lua | 426 |
| `ConsiderPingedDefend` | bot: Unit, lane: Lane, desire: number, building: Unit \| null, tier: number, nEffAllies: number, nEnemies: number | void | não | bots/FunLib/aba_defend.lua | 559 |
| `GetDefendDesire` | bot: Unit, lane: Lane | BotModeDesire | sim | bots/FunLib/aba_defend.lua<br>bots/mode_defend_tower_bot_generic.lua<br>bots/mode_defend_tower_mid_generic.lua<br>bots/mode_defend_tower_top_generic.lua | 595 |
| `GetDefendDesireHelper` | bot: Unit, lane: Lane | BotModeDesire | sim | bots/FunLib/aba_defend.lua | 622 |
| `DefendThink` | bot: Unit, lane: Lane | void | sim | bots/FunLib/aba_defend.lua<br>bots/mode_defend_tower_bot_generic.lua<br>bots/mode_defend_tower_mid_generic.lua<br>bots/mode_defend_tower_top_generic.lua | 913 |
| `OnEnd` | — | void | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 1212 |

## `typescript/bots/FunLib/aba_push.ts`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `updateBotStateCache` | bot: Unit, targetLoc: Vector | CachedBotState | não | bots/FunLib/aba_push.lua | 45 |
| `GetPushDesire` | bot: Unit, lane: Lane | BotModeDesire | sim | bots/FunLib/aba_push.lua<br>bots/mode_push_tower_bot_generic.lua<br>bots/mode_push_tower_mid_generic.lua<br>bots/mode_push_tower_top_generic.lua | 102 |
| `GetHumanLanePressureLane` | — | Lane | null | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/aba_defend.ts | 130 |
| `IsEnemyThreatNearOurBase` | — | boolean | não | bots/FunLib/aba_push.lua<br>bots/FunLib/responder_policy.lua<br>typescript/bots/FunLib/responder_policy.ts | 164 |
| `getActivePushGroupSize` | bot: Unit, lane: Lane | number | não | bots/FunLib/aba_push.lua | 191 |
| `GetPushDesireHelper` | bot: Unit, lane: Lane | BotModeDesire | sim | bots/FunLib/aba_push.lua | 208 |
| `presence_adjust` | score: number, loc: Vector | number | não | bots/FunLib/aba_push.lua | 614 |
| `UnitIsValidObjective` | u: Unit \| null | u is Unit | não | bots/FunLib/aba_push.lua | 620 |
| `UnitIsBarracks` | u: Unit | boolean | não | bots/FunLib/aba_push.lua | 624 |
| `UnitIsMeleeBarracks` | u: Unit | boolean | não | bots/FunLib/aba_push.lua | 628 |
| `UnitIsRangedBarracks` | u: Unit | boolean | não | bots/FunLib/aba_push.lua | 631 |
| `UnitIsT3` | u: Unit | boolean | não | bots/FunLib/aba_push.lua | 634 |
| `UnitIsT4` | u: Unit | boolean | não | bots/FunLib/aba_push.lua | 637 |
| `ObjectiveScore` | bot: Unit, u: Unit \| null, targetLoc: Vector \| null | number | não | bots/FunLib/aba_push.lua | 651 |
| `SelectOrStickHGTarget` | bot: Unit, lane: Lane, targetLoc: Vector \| null | Unit | null | não | bots/FunLib/aba_push.lua | 673 |
| `WhichLaneToPush` | _bot: Unit, _lane: Lane | Lane | sim | bots/FunLib/aba_push.lua | 728 |
| `PushThink` | bot: Unit, lane: Lane | void | sim | bots/FunLib/aba_push.lua<br>bots/mode_push_tower_bot_generic.lua<br>bots/mode_push_tower_mid_generic.lua<br>bots/mode_push_tower_top_generic.lua | 852 |
| `TryClearingOtherLaneHighGround` | _bot: Unit, vLocation: Vector | Unit | null | sim | bots/FunLib/aba_push.lua | 1062 |
| `CanBeAttacked` | building: Unit \| null | boolean | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_broodmother.lua | 1121 |
| `IsEnemyTP` | nID: number | boolean | sim | bots/FunLib/aba_push.lua | 1125 |
| `IsInDangerWithinTower` | hUnit: Unit, fThreshold: number, fDuration: number | boolean | sim | bots/FunLib/aba_push.lua | 1134 |
| `GetSpecialUnitsNearby` | bot: Unit, hUnitList: Unit[], nRadius: number | Unit[] | sim | bots/FunLib/aba_push.lua | 1146 |
| `IsHealthyInsideFountain` | hUnit: Unit | boolean | sim | bots/FunLib/aba_push.lua | 1174 |
| `GetAllyHeroesAttackingUnit` | hUnit: Unit | Unit[] | sim | bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 1178 |
| `GetAllyCreepsAttackingUnit` | hUnit: Unit | Unit[] | sim | bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 1189 |
| `GetLaneBuildingTier` | nLane: Lane | number | sim | bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 1201 |
| `ShouldWaitForImportantItemsSpells` | vLocation: Vector | boolean | sim | bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 1227 |
| `HasBackdoorProtect` | target: Unit | boolean | sim | bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 1236 |
| `IsAnyTargetBackdooredAt` | _bot: Unit, lane: Lane | boolean | sim | bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 1253 |
| `FindBestHGTarget` | bot: Unit, radius: number, targetLoc: Vector \| null | Unit | null | sim | bots/FunLib/aba_push.lua | 1279 |

## `typescript/bots/FunLib/global_cache.ts`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `getGlobalGameState` | — | GlobalGameState | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/aba_push.ts | 73 |
| `getGlobalUnitState` | — | GlobalUnitState | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/aba_push.ts | 118 |
| `GetHighGroundEdgeWaitPoint` | team: Team, lane: Lane | Vector | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_defend.ts | 147 |
| `getGlobalLocationState` | — | GlobalLocationState | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/aba_push.ts | 169 |
| `getCachedData` | key: string, ttl: number, fetchFn: () => T | T | sim | bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_push.ts | 208 |
| `cleanupGlobalCache` | — | void | sim | bots/FunLib/global_cache.lua | 228 |
| `clearAllCaches` | — | void | sim | bots/FunLib/global_cache.lua | 242 |
| `getCachedAlliesNearLoc` | location: Vector, radius: number | Unit[] | sim | bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_push.ts | 254 |
| `getCachedEnemiesNearLoc` | location: Vector, radius: number | Unit[] | sim | bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_push.ts | 264 |
| `autoCleanupCache` | — | void | sim | bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_push.ts | 273 |
