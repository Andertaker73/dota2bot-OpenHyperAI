# Code Map — OpenHyperAI

> Gerado automaticamente por `scripts/generate-code-map.js`. Não edite manualmente.

## `bots/FunLib/action_arbiter.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `ActionArbiter.NewTick` | now | — | não | bots/FunLib/action_arbiter_bridge.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_laning_generic.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 16 |
| `ActionArbiter.Submit` | tick, candidate | — | não | bots/FunLib/action_arbiter_bridge.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_laning_generic.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 26 |
| `ActionArbiter.Resolve` | tick, now | — | não | bots/FunLib/action_arbiter_bridge.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_laning_generic.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 82 |
| `ActionArbiter.Execute` | bot, candidate | — | não | bots/FunLib/action_arbiter_bridge.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_laning_generic.lua<br>typescript/bots/FunLib/action_arbiter_bridge.ts | 124 |

## `bots/FunLib/jmz_func.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `J.HasMovableUndyingModifier` | botTarget, nDelay | — | sim | — | 62 |
| `J.GetUnitAllyCountAroundEnemyTarget` | target, nRadius | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_shadow_demon.lua<br>bots/BotLib/hero_warlock.lua | 80 |
| `J.GetAroundTargetEnemyUnitCount` | target, nRadius | — | sim | bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_medusa.lua<br>bots/BotLib/hero_shadow_demon.lua<br>bots/BotLib/hero_shadow_shaman.lua<br>bots/BotLib/hero_sven.lua | 92 |
| `J.GetAroundTargetLocEnemyUnitCount` | targetLoc, nRadius | — | sim | — | 97 |
| `J.GetAroundTargetEnemyHeroCount` | target, nRadius | — | sim | bots/BotLib/hero_jakiro.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_sven.lua | 104 |
| `J.GetNearbyAroundLocationUnitCount` | bEnemy, bHero, nRadius, vLoc | — | sim | bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_earthshaker.lua<br>bots/BotLib/hero_lion.lua<br>bots/BotLib/hero_viper.lua | 112 |
| `J.GetAttackEnemysAllyCreepCount` | target, nRadius | — | sim | bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_shadow_shaman.lua<br>bots/BotLib/hero_skeleton_king.lua<br>bots/BotLib/hero_sven.lua | 154 |
| `J.GetVulnerableWeakestUnit` | bot, bHero, bEnemy, nRadius | — | sim | bots/BotLib/hero_nyx_assassin.lua<br>bots/BotLib/hero_obsidian_destroyer.lua<br>bots/BotLib/hero_pangolier.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_shadow_demon.lua | 173 |
| `J.GetVulnerableUnitNearLoc` | bot, bHero, bEnemy, nCastRange, nRadius, vLoc | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_grimstroke.lua<br>bots/BotLib/hero_zuus.lua<br>bots/FunLib/rubick_hero/arc_warden.lua | 185 |
| `J.GetAoeEnemyHeroLocation` | bot, nCastRange, nRadius, nCount | — | sim | bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_death_prophet.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_kez.lua | 214 |
| `J.IsWithoutTarget` | bot | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_leshrac.lua<br>bots/BotLib/hero_magnataur.lua | 247 |
| `J.GetProperTarget` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 255 |
| `J.IsAllyCanKill` | target | — | sim | — | 281 |
| `J.IsOtherAllyCanKillTarget` | bot, target | — | sim | bots/BotLib/hero_mirana.lua<br>bots/BotLib/hero_sniper.lua<br>bots/BotLib/hero_zuus.lua<br>bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua | 320 |
| `J.GetRetreatingAlliesNearLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_winter_wyvern.lua<br>bots/FunLib/aba_defend.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 370 |
| `J.GetAlliesNearLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 394 |
| `J.GetEnemiesNearLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 417 |
| `J.GetAnyEnemiesNearLoc` | vLoc, nRadius | — | sim | — | 440 |
| `J.GetIllusionsNearLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_earthshaker.lua | 460 |
| `J.IsAllyHeroBetweenAllyAndEnemy` | hAlly, hEnemy, vLoc, nRadius | — | sim | bots/BotLib/hero_drow_ranger.lua | 483 |
| `J.IsUnderLongDurationStun` | enemyHero | — | sim | bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_winter_wyvern.lua | 521 |
| `J.GetUltimateAbility` | bot | — | sim | bots/ability_item_usage_generic.lua | 531 |
| `J.CanUseRefresherShard` | bot | — | sim | bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_invoker.lua<br>bots/ability_item_usage_generic.lua | 540 |
| `J.GetMostUltimateCDUnit` | — | — | sim | bots/mode_team_roam_generic.lua | 564 |
| `J.GetPickUltimateScepterUnit` | — | — | sim | — | 598 |
| `J.CanUseRefresherOrb` | bot | — | sim | — | 637 |
| `J.IsNoItemIllution` | bot | — | sim | bots/ability_item_usage_generic.lua | 657 |
| `J.IsNoAbilityIllution` | bot | — | sim | bots/ability_item_usage_generic.lua | 673 |
| `J.IsSuspiciousIllusion` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 691 |
| `J.CanCastAbilityOnTarget` | npcTarget, bIgnoreMagicImmune | — | sim | bots/BotLib/hero_bounty_hunter.lua<br>bots/FunLib/rubick_hero/bounty_hunter.lua | 770 |
| `J.CanCastAbility` | ability | — | sim | bots/BotLib/hero_bloodseeker.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_crystal_maiden.lua | 781 |
| `J.IsTier1` | tower | — | sim | — | 796 |
| `J.IsTier2` | tower | — | sim | — | 808 |
| `J.IsTier3p` | tower | — | sim | — | 820 |
| `J.CanBlinkDagger` | bot | — | sim | bots/BotLib/hero_mars.lua<br>bots/BotLib/hero_tinker.lua | 834 |
| `J.CanBlackKingBar` | bot | — | sim | bots/BotLib/hero_primal_beast.lua | 858 |
| `J.CanCastOnMagicImmune` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_beastmaster.lua | 881 |
| `J.IsNotImmune` | botTarget | — | sim | bots/FunLib/minion_lib/primal_split.lua | 890 |
| `J.FilterEnemiesForStun` | enemies | — | sim | bots/FunLib/minion_lib/primal_split.lua | 897 |
| `J.CanCastOnNonMagicImmune` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 908 |
| `J.IsInEtherealForm` | npcTarget | — | sim | bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_morphling.lua<br>bots/BotLib/hero_ringmaster.lua<br>bots/BotLib/hero_rubick.lua<br>bots/BotLib/hero_terrorblade.lua | 918 |
| `J.CanCastOnTargetAdvanced` | npcTarget | — | sim | bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 926 |
| `J.CanCastUnitSpellOnTarget` | npcTarget, nDelay | — | sim | — | 970 |
| `J.CanKillTarget` | npcTarget, dmg, dmgType | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 986 |
| `J.WillKillTarget` | npcTarget, dmg, dmgType, nDelay | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_dragon_knight.lua | 997 |
| `J.WillMixedDamageKillTarget` | npcTarget, nPhysicalDamge, nMagicalDamage, nPureDamage, nDelay | — | sim | bots/BotLib/hero_riki.lua | 1011 |
| `J.WillMagicKillTarget` | bot, npcTarget, dmg, nDelay | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_death_prophet.lua | 1030 |
| `J.HasForbiddenModifier` | npcTarget | — | sim | bots/BotLib/hero_legion_commander.lua<br>bots/BotLib/hero_sven.lua<br>bots/BotLib/hero_templar_assassin.lua<br>bots/ability_item_usage_generic.lua | 1078 |
| `J.GetHeroesTargetingUnit` | tUnits, hUnit | — | sim | bots/BotLib/hero_life_stealer.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_rune_generic.lua | 1128 |
| `J.GetSameUnitType` | hUnit, nRadius, sUnitName, bAttacking | — | sim | bots/mode_retreat_generic.lua | 1142 |
| `J.GetUnitListTotalAttackDamage` | bot, tUnits, fTimeInterval | — | sim | bots/mode_retreat_generic.lua | 1162 |
| `J.IsTargetedByEnemyWithModifier` | tUnits, sModifierName | — | sim | bots/mode_retreat_generic.lua | 1201 |
| `J.ShouldEscape` | bot | — | sim | bots/BotLib/hero_queenofpain.lua | 1214 |
| `J.GetClosestTeamLane` | unit | — | sim | bots/FunLib/minion_lib/illusions.lua<br>bots/FunLib/minion_lib/primal_split.lua | 1229 |
| `J.GetFirstBotInTeam` | — | — | sim | bots/mode_side_shop_generic.lua | 1252 |
| `J.GetSpecialUnits` | — | — | sim | bots/FunLib/minion_lib/illusions.lua | 1299 |
| `J.IsDisabled` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1303 |
| `J.IsTaunted` | npcTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_beastmaster.lua | 1336 |
| `J.IsInRange` | bot, npcTarget, nRadius | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1349 |
| `J.IsInLocRange` | npcTarget, nLoc, nRadius | — | sim | bots/BotLib/hero_death_prophet.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_lina.lua<br>bots/BotLib/hero_pugna.lua<br>bots/BotLib/hero_riki.lua | 1359 |
| `J.HasItemInInventory` | hItem | — | sim | bots/ability_item_usage_generic.lua | 1368 |
| `J.IsInTeamFight` | bot, nRadius | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 1372 |
| `J.GetItem` | itemName | — | sim | bots/BotLib/hero_tinker.lua<br>bots/FunLib/utils.lua<br>typescript/bots/FunLib/utils.ts | 1382 |
| `J.GetItem2` | bot, sItemName | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/responder_policy.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/jmz_func.d.ts<br>typescript/bots/FunLib/responder_policy.ts | 1397 |
| `J.IsRetreating` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1413 |
| `J.GetAbility` | bot, abilityName | — | sim | — | 1426 |
| `J.IsUnitNearby` | bot, tUnits, nRadius, sUnitName, bHero | — | sim | bots/mode_retreat_generic.lua | 1439 |
| `J.IsGoingOnSomeone` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1459 |
| `IsEnemyTerrorbladeNear` | unit, nRadius | — | não | — | 1471 |
| `GetUnitAttackDamage` | unit, fInterval, bIllusion | — | não | — | 1485 |
| `J.IsDefending` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 1523 |
| `J.IsAnyAllyDefending` | bot, lane | — | sim | typescript/bots/FunLib/jmz_func.d.ts | 1533 |
| `J.IsPushing` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 1551 |
| `J.MultipleAlliesArePushing` | — | — | sim | — | 1561 |
| `J.IsLaning` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua | 1576 |
| `J.IsDoingRoshan` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 1583 |
| `J.IsFarming` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 1592 |
| `J.IsShopping` | bot | — | sim | — | 1605 |
| `J.GetTeamFountain` | — | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_dark_seer.lua<br>bots/BotLib/hero_earthshaker.lua<br>bots/BotLib/hero_furion.lua | 1616 |
| `J.GetEnemyFountain` | — | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_kunkka.lua<br>bots/BotLib/hero_marci.lua<br>bots/BotLib/hero_muerta.lua | 1629 |
| `J.GetComboItem` | bot, sItemName | — | sim | bots/BotLib/hero_arc_warden.lua | 1643 |
| `J.HasItem` | bot, sItemName | — | sim | bots/BotLib/hero_hoodwink.lua<br>bots/BotLib/hero_lone_druid_bear.lua<br>bots/BotLib/hero_primal_beast.lua<br>bots/FunLib/aba_item.lua<br>bots/FunLib/aba_site.lua | 1655 |
| `J.FindItemSlotNotInNonbackpack` | bot, sItemName | — | sim | bots/mode_roam_generic.lua | 1665 |
| `J.IsItemAvailable` | sItemName | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_chaos_knight.lua<br>bots/BotLib/hero_crystal_maiden.lua | 1671 |
| `J.GetMostHpUnit` | unitList | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_huskar.lua | 1685 |
| `J.GetLeastHpUnit` | unitList | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_sven.lua | 1707 |
| `J.IsAllowedToSpam` | bot, nManaCost | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bloodseeker.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_dazzle.lua | 1727 |
| `J.IsAllyUnitSpell` | sAbilityName | — | sim | bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_slark.lua | 1738 |
| `J.IsProjectileUnitSpell` | sAbilityName | — | sim | bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_slark.lua | 1745 |
| `J.IsOnlyProjectileSpell` | sAbilityName | — | sim | — | 1753 |
| `J.IsStunProjectileSpell` | sAbilityName | — | sim | — | 1760 |
| `J.IsWillBeCastUnitTargetSpell` | bot, nRadius | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_life_stealer.lua<br>bots/BotLib/hero_morphling.lua<br>bots/BotLib/hero_nyx_assassin.lua | 1767 |
| `J.IsWillBeCastPointSpell` | bot, nRadius | — | sim | bots/BotLib/hero_life_stealer.lua<br>bots/ability_item_usage_generic.lua | 1810 |
| `J.IsProjectileIncoming` | bot, range | — | sim | bots/ability_item_usage_generic.lua | 1839 |
| `J.IsUnitTargetProjectileIncoming` | bot, range | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_morphling.lua<br>bots/BotLib/hero_nyx_assassin.lua<br>bots/BotLib/hero_pangolier.lua | 1864 |
| `J.IsStunProjectileIncoming` | bot, range | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_dark_willow.lua<br>bots/BotLib/hero_ember_spirit.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_furion.lua | 1893 |
| `J.IsAttackProjectileIncoming` | bot, range | — | sim | bots/ability_item_usage_generic.lua | 1913 |
| `J.IsNotAttackProjectileIncoming` | bot, range | — | sim | bots/BotLib/hero_juggernaut.lua<br>bots/BotLib/hero_life_stealer.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_riki.lua<br>bots/BotLib/hero_sand_king.lua | 1931 |
| `J.GetAttackProDelayTime` | bot, nCreep | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_silencer.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua<br>bots/mode_laning_generic.lua | 1954 |
| `J.GetCreepAttackActivityWillRealDamage` | nUnit, nTime | — | sim | — | 2021 |
| `J.GetCreepAttackProjectileWillRealDamage` | nUnit, nTime | — | sim | bots/mode_team_roam_generic.lua | 2082 |
| `J.GetTotalAttackWillRealDamage` | nUnit, nTime | — | sim | bots/BotLib/hero_silencer.lua | 2107 |
| `J.GetAttackProjectileDamageByRange` | nUnit, nRadius | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_leshrac.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_necrolyte.lua<br>bots/BotLib/hero_phantom_lancer.lua | 2114 |
| `J.GetCorrectLoc` | npcTarget, fDelay | — | sim | bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_earth_spirit.lua<br>bots/BotLib/hero_elder_titan.lua | 2132 |
| `J.GetDistanceFromLaneFront` | bot | — | sim | — | 2157 |
| `J.GetEscapeLoc` | — | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_dawnbreaker.lua<br>bots/BotLib/hero_earth_spirit.lua<br>bots/BotLib/hero_ember_spirit.lua<br>bots/BotLib/hero_faceless_void.lua | 2161 |
| `J.IsStuck2` | bot | — | sim | — | 2181 |
| `J.IsStuck` | bot | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_broodmother.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_earth_spirit.lua | 2200 |
| `J.IsExistInTable` | u, tUnit | — | sim | bots/BotLib/hero_medusa.lua<br>bots/FunLib/aba_item.lua | 2224 |
| `J.CombineTwoTable` | tableA, tableB | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_jakiro.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_riki.lua | 2239 |
| `J.GetInvUnitInLocCount` | bot, nRadius, nFindRadius, vLocation, pierceImmune | — | sim | bots/BotLib/hero_bloodseeker.lua<br>bots/BotLib/hero_medusa.lua<br>bots/FunLib/rubick_hero/bloodseeker.lua | 2253 |
| `J.GetInLocLaneCreepCount` | bot, nRadius, nFindRadius, vLocation | — | sim | bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_silencer.lua<br>bots/BotLib/hero_sniper.lua | 2272 |
| `J.GetInvUnitCount` | pierceImmune, unitList | — | sim | bots/BotLib/hero_zuus.lua | 2289 |
| `J.HasHealingItem` | bot | — | sim | bots/mode_roam_generic.lua | 2308 |
| `J.ShouldGoFarmDuringLaning` | bot | — | sim | bots/mode_laning_generic.lua | 2314 |
| `J.GetDistanceFromEnemyFountain` | bot | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_drow_ranger.lua<br>bots/FunLib/rubick_hero/arc_warden.lua<br>bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua | 2328 |
| `J.GetDistanceFromAllyFountain` | bot | — | sim | bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_riki.lua | 2338 |
| `J.GetDistanceFromAncient` | bot, bEnemy | — | sim | bots/FunLib/aba_special_units.lua<br>bots/FunLib/utils.lua<br>bots/mode_laning_generic.lua<br>bots/mode_retreat_generic.lua<br>typescript/bots/FunLib/utils.ts | 2348 |
| `J.GetAroundTargetAllyHeroCount` | target, nRadius | — | sim | bots/BotLib/hero_necrolyte.lua<br>bots/ability_item_usage_generic.lua | 2359 |
| `J.GetAroundTargetOtherAllyHeroCount` | bot, target, nRadius | — | sim | bots/ability_item_usage_generic.lua | 2368 |
| `J.GetAllyCreepNearLoc` | bot, vLoc, nRadius | — | sim | — | 2382 |
| `J.GetAllyUnitCountAroundEnemyTarget` | bot, target, nRadius | — | sim | bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_silencer.lua<br>bots/FunLib/rubick_hero/crystal_maiden.lua | 2402 |
| `J.GetNearbyHeroes` | bot, nRadius, bEnemy, bBotMode | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 2436 |
| `J.GetAroundBotUnitList` | bot, nRadius, bEnemy | — | sim | bots/BotLib/hero_bounty_hunter.lua<br>bots/FunLib/rubick_hero/bounty_hunter.lua | 2486 |
| `J.GetLocationToLocationDistance` | fLoc, sLoc | — | sim | bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_centaur.lua<br>bots/BotLib/hero_elder_titan.lua<br>bots/BotLib/hero_muerta.lua | 2513 |
| `J.GetUnitTowardDistanceLocation` | bot, towardTarget, nDistance | — | sim | bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_pugna.lua<br>bots/BotLib/hero_riki.lua<br>bots/BotLib/hero_sand_king.lua | 2525 |
| `J.GetLocationTowardDistanceLocation` | bot, towardLocation, nDistance | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_pugna.lua<br>bots/BotLib/hero_riki.lua | 2535 |
| `J.GetFaceTowardDistanceLocation` | bot, nDistance | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_juggernaut.lua<br>bots/BotLib/hero_kunkka.lua<br>bots/BotLib/hero_nevermore.lua<br>bots/BotLib/hero_phantom_lancer.lua | 2545 |
| `J.SetBotPing` | vLoc | — | sim | — | 2556 |
| `J.SetBotPrint` | sMessage, vLoc, bReport, bPing | — | sim | bots/BotLib/hero_silencer.lua | 2563 |
| `J.SetReportMotive` | bDebugFile, sMotive | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_death_prophet.lua | 2585 |
| `J.GetCastLocation` | bot, npcTarget, nCastRange, nRadius | — | sim | bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_death_prophet.lua<br>bots/BotLib/hero_legion_commander.lua<br>bots/BotLib/hero_queenofpain.lua<br>bots/BotLib/hero_silencer.lua | 2603 |
| `J.GetDelayCastLocation` | bot, npcTarget, nCastRange, nRadius, nTime | — | sim | bots/BotLib/hero_bloodseeker.lua<br>bots/BotLib/hero_lina.lua<br>bots/BotLib/hero_lion.lua<br>bots/BotLib/hero_pugna.lua<br>bots/BotLib/hero_riki.lua | 2639 |
| `J.GetOne` | number | — | sim | bots/BotLib/hero_silencer.lua | 2659 |
| `J.GetTwo` | number | — | sim | — | 2666 |
| `J.SetQueueToInvisible` | bot | — | sim | bots/BotLib/hero_bane.lua<br>bots/FunLib/rubick_hero/bane.lua | 2673 |
| `J.SetQueueSwitchPtToINT` | bot | — | sim | bots/mode_farm_generic.lua | 2718 |
| `J.SetQueueUseSoulRing` | bot | — | sim | — | 2738 |
| `J.SetQueuePtToINT` | bot, bSoulRingUsed | — | sim | bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 2759 |
| `J.IsPTReady` | bot, status | — | sim | bots/mode_farm_generic.lua | 2773 |
| `J.ShouldSwitchPTStat` | bot, pt | — | sim | bots/ability_item_usage_generic.lua | 2806 |
| `J.IsOtherAllysTarget` | unit | — | sim | bots/BotLib/hero_crystal_maiden.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_largo.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_mirana.lua | 2832 |
| `J.IsAllysTarget` | unit | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_shadow_shaman.lua | 2856 |
| `J.ToNearest500` | num | — | sim | — | 2876 |
| `J.ToNearest1000` | num | — | sim | — | 2881 |
| `J.IsKeyWordUnit` | keyWord, uUnit | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_bounty_hunter.lua | 2885 |
| `J.IsHumanPlayer` | nUnit | — | sim | bots/ability_item_usage_generic.lua | 2896 |
| `J.IsValid` | nTarget | — | sim | bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 2903 |
| `J.IsValidTarget` | nTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 2916 |
| `J.IsValidHero` | nTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 2921 |
| `J.IsValidBuilding` | nTarget | — | sim | bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_death_prophet.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_drow_ranger.lua | 2925 |
| `J.IsRoshan` | nTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_arc_warden.lua | 2929 |
| `J.IsMoving` | bot | — | sim | bots/BotLib/hero_dark_willow.lua<br>bots/BotLib/hero_kunkka.lua<br>bots/BotLib/hero_lone_druid.lua<br>bots/BotLib/hero_lone_druid_bear.lua<br>bots/BotLib/hero_muerta.lua | 2940 |
| `J.IsRunning` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_batrider.lua | 2955 |
| `J.IsAttacking` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_arc_warden.lua | 2964 |
| `J.IsChasingTarget` | bot, nTarget | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_bounty_hunter.lua | 2983 |
| `J.IsRealInvisible` | bot | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua | 2998 |
| `J.GetModifierTime` | bot, sModifierName | — | sim | bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_largo.lua | 3020 |
| `J.GetModifierCount` | bot, sModifierName | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_lion.lua<br>bots/BotLib/hero_nevermore.lua<br>bots/BotLib/hero_primal_beast.lua<br>bots/BotLib/hero_shadow_demon.lua | 3038 |
| `J.GetUniqueModifierCount` | bot, sModifierName | — | sim | bots/BotLib/hero_oracle.lua | 3056 |
| `J.GetRemainStunTime` | bot | — | sim | bots/BotLib/hero_mirana.lua | 3076 |
| `J.IsTeamActivityCount` | bot, nCount | — | sim | bots/mode_farm_generic.lua | 3094 |
| `J.GetSpecialModeAllies` | bot, nDistance, nMode | — | sim | bots/BotLib/hero_mars.lua<br>bots/BotLib/hero_phoenix.lua<br>bots/BotLib/hero_windrunner.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_team_roam_generic.lua | 3114 |
| `J.GetSpecialModeAlliesCount` | nMode | — | sim | — | 3136 |
| `J.GetTeamFightLocation` | bot | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_centaur.lua<br>bots/BotLib/hero_chen.lua<br>bots/BotLib/hero_dark_willow.lua | 3145 |
| `J.GetTeamFightAlliesCount` | bot | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_silencer.lua | 3174 |
| `J.GetCenterOfUnits` | nUnits | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_beastmaster.lua | 3195 |
| `J.GetMostFarmLaneDesire` | bot | — | sim | bots/BotLib/hero_tinker.lua<br>bots/ability_item_usage_generic.lua | 3220 |
| `J.GetMostDefendLaneDesire` | — | — | sim | bots/BotLib/hero_furion.lua<br>bots/mode_farm_generic.lua<br>bots/mode_team_roam_generic.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 3245 |
| `J.GetDefendLaneDesire` | lane | — | sim | bots/FunLib/aba_defend.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/ts_libs/dota/globals.d.ts | 3269 |
| `J.IsT3TowerDown` | team, lane | — | sim | — | 3278 |
| `J.IsPingCloseToValidTower` | nTeam, ping, nRadius, fInterval | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/aba_push.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 3288 |
| `J.IsRoshanCloseToChangingSides` | — | — | sim | bots/ability_item_usage_generic.lua<br>bots/mode_roshan_generic.lua | 3326 |
| `J.GetMostPushLaneDesire` | — | — | sim | bots/mode_team_roam_generic.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 3330 |
| `J.GetClosestAlly` | bot, nRadius | — | sim | bots/mode_team_roam_generic.lua | 3350 |
| `J.GetNearestLaneFrontLocation` | nUnitLoc, bEnemy, fDeltaFromFront | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/FunLib/rubick_hero/arc_warden.lua<br>bots/ability_item_usage_generic.lua | 3368 |
| `J.GetAttackableWeakestUnit` | bot, nRadius, bHero, bEnemy | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_chen.lua<br>bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_lich.lua | 3395 |
| `J.GetAttackableWeakestUnitFromList` | bot, unitList | — | sim | bots/mode_roam_generic.lua | 3407 |
| `J.CannotBeKilled` | bot, botTarget | — | sim | bots/BotLib/hero_dazzle.lua | 3448 |
| `J.CanIgnoreLowHp` | bot | — | sim | bots/mode_team_roam_generic.lua | 3460 |
| `J.ScoreEnemyTarget` | bot, enemy, alliesNearby | — | sim | — | 3472 |
| `J.GetBestTeamTarget` | bot, enemyHeroes, allyHeroes | — | sim | — | 3557 |
| `J.CanBeAttacked` | unit | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_broodmother.lua | 3595 |
| `J.GetHP` | unit | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua | 3622 |
| `J.GetEffectiveHP` | bot | — | sim | — | 3633 |
| `J.GetMP` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_batrider.lua | 3655 |
| `J.GetAllyList` | bot, nRadius | — | sim | bots/BotLib/hero_sven.lua<br>bots/ability_item_usage_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_team_roam_generic.lua | 3663 |
| `J.GetAllyCount` | bot, nRadius | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_razor.lua<br>bots/ability_item_usage_generic.lua<br>bots/mode_farm_generic.lua | 3685 |
| `J.GetAroundEnemyHeroList` | nRadius | — | sim | bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_ember_spirit.lua | 3694 |
| `J.GetAroundCreepList` | nRadius, bEnemy, bNeutral, bLaneCreep | — | sim | — | 3703 |
| `J.GetAroundBuildingList` | nRadius, bEnemy, bTower, bShrine, bFiller, bBarrack, bAcient | — | sim | — | 3724 |
| `J.GetEnemyList` | bot, nRadius | — | sim | bots/BotLib/hero_chaos_knight.lua<br>bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_jakiro.lua<br>bots/BotLib/hero_kunkka.lua<br>bots/BotLib/hero_lich.lua | 3741 |
| `J.GetEnemyCount` | bot, nRadius | — | sim | bots/BotLib/hero_dazzle.lua<br>bots/BotLib/hero_medusa.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_razor.lua<br>bots/ability_item_usage_generic.lua | 3762 |
| `J.ConsiderTarget` | — | — | sim | bots/BotLib/hero_luna.lua<br>bots/BotLib/hero_medusa.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_nevermore.lua<br>bots/BotLib/hero_sniper.lua | 3770 |
| `J.IsHaveAegis` | bot | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_doom_bringer.lua<br>bots/BotLib/hero_lina.lua | 3797 |
| `J.DoesTeamHaveAegis` | — | — | sim | bots/FunLib/global_cache.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/global_cache.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 3801 |
| `J.GetCoresAverageNetworth` | — | — | sim | bots/FunLib/override_generic/mode_laning_generic.lua<br>bots/mode_laning_generic.lua<br>bots/mode_side_shop_generic.lua | 3823 |
| `J.GetCoresMaxNetworth` | — | — | sim | — | 3846 |
| `J.IsLocHaveTower` | nRadius, bEnemy, nLoc | — | sim | bots/ability_item_usage_generic.lua | 3869 |
| `J.GetNearbyLocationToTp` | nLoc | — | sim | bots/BotLib/hero_tinker.lua<br>bots/ability_item_usage_generic.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 3894 |
| `J.IsEnemyFacingUnit` | bot, nRadius, nDegrees | — | sim | bots/ability_item_usage_generic.lua | 3940 |
| `J.IsAllyFacingUnit` | bot, nRadius, nDegrees | — | sim | — | 3960 |
| `J.IsEnemyTargetUnit` | nUnit, nRadius | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_zuus.lua | 3981 |
| `J.IsCastingUltimateAbility` | bot | — | sim | bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_centaur.lua<br>bots/BotLib/hero_dark_willow.lua<br>bots/BotLib/hero_dawnbreaker.lua<br>bots/BotLib/hero_earth_spirit.lua | 3999 |
| `J.IsInAllyArea` | bot | — | sim | bots/mode_farm_generic.lua | 4016 |
| `J.IsInEnemyArea` | bot | — | sim | bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_sven.lua<br>bots/BotLib/hero_templar_assassin.lua<br>bots/FunLib/rubick_hero/bounty_hunter.lua | 4031 |
| `J.IsAnyAllyHeroSurroundedByManyAllies` | — | — | sim | — | 4046 |
| `J.IsAllyHeroAroundLocation` | vLoc, nRadius | — | sim | — | 4063 |
| `J.IsEnemyHeroAroundLocation` | vLoc, nRadius | — | sim | bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/ability_item_usage_generic.lua | 4081 |
| `J.GetLastSeenEnemiesNearLoc` | vLoc, nRadius | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/mode_farm_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_side_shop_generic.lua | 4108 |
| `J.GetNumOfAliveHeroes` | bEnemy | — | sim | bots/BotLib/hero_mirana.lua<br>bots/BotLib/hero_phantom_assassin.lua<br>bots/BotLib/hero_queenofpain.lua<br>bots/BotLib/hero_riki.lua<br>bots/FunLib/global_cache.lua | 4135 |
| `J.GetNumOfHeroesNearLocation` | bEnemy, location, distance | — | sim | — | 4157 |
| `J.GetHeroesNearLocation` | bEnemy, location, distance | — | sim | bots/BotLib/hero_elder_titan.lua<br>bots/BotLib/hero_invoker.lua<br>typescript/bots/FunLib/jmz_func.d.ts | 4169 |
| `J.GetAverageLevel` | bEnemy | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/aba_defend.ts | 4182 |
| `J.GetNumOfTeamTotalKills` | bEnemy | — | sim | bots/ability_item_usage_generic.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/aba_push.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 4205 |
| `J.IsEarlyGame` | — | — | sim | bots/BotLib/hero_chaos_knight.lua<br>bots/BotLib/hero_morphling.lua<br>bots/FunLib/aba_ward_utility.lua<br>bots/FunLib/global_cache.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua | 4225 |
| `J.IsMidGame` | — | — | sim | bots/BotLib/hero_chaos_knight.lua<br>bots/FunLib/global_cache.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/global_cache.ts | 4232 |
| `J.IsLateGame` | — | — | sim | bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_mars.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/global_cache.lua | 4239 |
| `J.DotProduct` | A, B | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_marci.lua<br>bots/BotLib/hero_mars.lua | 4246 |
| `J.ConsiderForMkbDisassembleMask` | bot | — | sim | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_medusa.lua<br>bots/BotLib/hero_muerta.lua<br>bots/BotLib/hero_razor.lua<br>bots/BotLib/hero_sniper.lua | 4250 |
| `J.HasNotActionLast` | nCD, nNumber | — | sim | bots/mode_farm_generic.lua | 4320 |
| `J.GetCastDelay` | bot, unit, nPointTime, nProjectSpeed | — | sim | — | 4335 |
| `J.CanBreakTeleport` | bot, unit, nPointTime, nProjectSpeed | — | sim | — | 4347 |
| `J.CanBeCast` | ability | — | sim | bots/BotLib/hero_nyx_assassin.lua | 4360 |
| `J.CanSpamSpell` | bot, manaCost | — | sim | bots/BotLib/hero_tiny.lua | 4364 |
| `J.GetProperCastRange` | bIgnore, hUnit, abilityCR | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_brewmaster.lua | 4374 |
| `J.GetLowestHPUnit` | tUnits, bIgnoreImmune | — | sim | — | 4389 |
| `J.AllowedToSpam` | bot, manaCost | — | sim | bots/BotLib/hero_ember_spirit.lua | 4404 |
| `J.CountVulnerableUnit` | tUnits, locAOE, nRadius, nUnits | — | sim | — | 4408 |
| `J.GetProperLocation` | hUnit, nDelay | — | sim | — | 4421 |
| `J.CountNotStunnedUnits` | tUnits, locAOE, nRadius, nUnits | — | sim | bots/BotLib/hero_snapfire.lua | 4428 |
| `J.CountInvUnits` | pierceImmune, units | — | sim | — | 4441 |
| `J.GetMostHPPercent` | listUnits, magicImmune | — | sim | bots/BotLib/hero_terrorblade.lua | 4453 |
| `J.HasAghanimsShard` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_earth_spirit.lua<br>bots/BotLib/hero_pugna.lua | 4469 |
| `J.GetCanBeKilledUnit` | units, nDamage, nDmgType, magicImmune | — | sim | bots/BotLib/hero_earth_spirit.lua | 4473 |
| `J.GetClosestUnit` | units | — | sim | bots/BotLib/hero_earth_spirit.lua | 4486 |
| `J.IsModeTurbo` | — | — | sim | bots/BotLib/hero_alchemist.lua<br>bots/FunLib/aba_site.lua<br>bots/FunLib/rubick_hero/alchemist.lua<br>bots/FunLib/utils.lua<br>bots/ability_item_usage_generic.lua | 4494 |
| `J.IsCore` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_chen.lua | 4510 |
| `J.IsPosxHuman` | x | — | sim | bots/mode_laning_generic.lua | 4515 |
| `J.GetCoresTotalNetworth` | — | — | sim | — | 4529 |
| `J.GetPosition` | bot | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_item.lua<br>bots/FunLib/aba_role.lua<br>bots/FunLib/aba_site.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 4537 |
| `GetEffectiveHealthFromArmor` | nHealth, fArmor | — | não | — | 4549 |
| `GetHealthMultiplier` | hUnit | — | não | — | 4554 |
| `J.WeAreStronger` | bot, nRadius | — | sim | bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_earth_spirit.lua<br>bots/BotLib/hero_ember_spirit.lua<br>bots/BotLib/hero_enchantress.lua<br>bots/BotLib/hero_grimstroke.lua | 4576 |
| `J.CanCastAbilitySoon` | ability, fTime | — | sim | — | 4681 |
| `J.GetManaThreshold` | bot, nManaCost, hAbilityList | — | sim | bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_largo.lua<br>bots/BotLib/hero_life_stealer.lua | 4701 |
| `J.CheckLoneDruid` | — | — | sim | bots/mode_farm_generic.lua | 4736 |
| `J.RandomForwardVector` | length | — | sim | bots/FunLib/aba_defend.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 4751 |
| `J.GetUnitWithMinDistanceToLoc` | hUnit, hUnits, cUnits, fMinDist, vLoc | — | sim | — | 4768 |
| `J.GetUnitWithMaxDistanceToLoc` | hUnit, hUnits, cUnits, fMinDist, vLoc | — | sim | — | 4786 |
| `J.GetFurthestUnitToLocationFrommAll` | hUnit, nRange, vLoc | — | sim | bots/BotLib/hero_tiny.lua | 4804 |
| `J.GetClosestUnitToLocationFrommAll` | hUnit, nRange, vLoc | — | sim | — | 4825 |
| `J.GetClosestUnitToLocationFrommAll2` | hUnit, nRange, vLoc | — | sim | bots/BotLib/hero_tiny.lua | 4846 |
| `J.CheckTimeOfDay` | — | — | sim | bots/BotLib/hero_lycan.lua<br>bots/BotLib/hero_night_stalker.lua<br>bots/ability_item_usage_generic.lua<br>bots/mode_roshan_generic.lua | 4867 |
| `J.GetArmorReducers` | hero | — | sim | — | 4877 |
| `J.IsRoshanAlive` | — | — | sim | bots/ability_item_usage_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roshan_generic.lua | 4919 |
| `J.HasEnoughDPSForRoshan` | heroes | — | sim | bots/mode_roshan_generic.lua | 4934 |
| `J.IsNotSelf` | bot, ally | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_bounty_hunter.lua<br>bots/BotLib/hero_rattletrap.lua<br>bots/BotLib/hero_spectre.lua<br>bots/BotLib/hero_winter_wyvern.lua | 4964 |
| `J.IsThereNonSelfCoreNearby` | nRadius | — | sim | bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_earthshaker.lua<br>bots/BotLib/hero_grimstroke.lua<br>bots/BotLib/hero_hoodwink.lua<br>bots/BotLib/hero_kez.lua | 4973 |
| `J.GetAliveAllyCoreCount` | — | — | sim | bots/mode_side_shop_generic.lua | 4993 |
| `J.GetStrongestUnit` | nRange, hUnit, bEnemy, bMagicImune, fTime | — | sim | bots/BotLib/hero_batrider.lua<br>bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_enchantress.lua<br>bots/BotLib/hero_grimstroke.lua<br>bots/BotLib/hero_gyrocopter.lua | 5008 |
| `J.GetStrongestEnemyHero` | enemies | — | sim | bots/FunLib/minion_lib/primal_split.lua | 5030 |
| `J.GetDistance` | s, t | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_mars.lua<br>bots/BotLib/hero_rattletrap.lua<br>bots/BotLib/hero_techies.lua<br>bots/BotLib/hero_tinker.lua | 5045 |
| `J.IsHeroBetweenMeAndLocation` | hSource, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5049 |
| `J.IsEnemyBetweenMeAndLocation` | hSource, vLoc, nRadius | — | sim | bots/BotLib/hero_magnataur.lua | 5078 |
| `J.IsHeroBetweenMeAndTarget` | hSource, hTarget, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5097 |
| `J.IsCreepBetweenMeAndLocation` | hSource, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5124 |
| `J.IsUnitBetweenMeAndLocation` | hSource, hTarget, vTargetLoc, nRadius | — | sim | bots/BotLib/hero_pudge.lua<br>bots/BotLib/hero_rattletrap.lua<br>bots/BotLib/hero_ringmaster.lua | 5147 |
| `J.IsNonSiegeCreepBetweenMeAndLocation` | hSource, vLoc, nRadius | — | sim | — | 5168 |
| `J.IsThereCoreNearby` | nRadius | — | sim | bots/BotLib/hero_jakiro.lua<br>bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_morphling.lua<br>bots/BotLib/hero_pudge.lua<br>bots/BotLib/hero_venomancer.lua | 5197 |
| `J.GetClosestCore` | bot, nRadius | — | sim | bots/mode_team_roam_generic.lua | 5213 |
| `J.IsCreepBetweenMeAndTarget` | hSource, hTarget, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5232 |
| `J.IsAllyHeroBetweenMeAndTarget` | hSource, hTarget, vLoc, nRadius | — | sim | bots/FunLib/rubick_hero/rattletrap.lua | 5320 |
| `J.DidEnemyCastAbility` | — | — | sim | bots/BotLib/hero_dark_willow.lua | 5371 |
| `J.GetWeakestUnit` | nEnemyUnits | — | sim | bots/BotLib/hero_dark_willow.lua<br>bots/FunLib/minion_lib/primal_split.lua | 5409 |
| `J.HasInvisibilityOrItem` | npcEnemy | — | sim | bots/ability_item_usage_generic.lua | 5413 |
| `J.HasEnemyIceSpireNearby` | bot, nRange | — | sim | bots/mode_roam_generic.lua | 5428 |
| `J.AnyAllyAffectedByChainFrost` | bot, nRange | — | sim | bots/mode_roam_generic.lua | 5446 |
| `J.AdjustLocationWithOffset` | vLoc, offset, target | — | sim | — | 5466 |
| `J.AdjustLocationWithOffsetTowardsFountain` | loc, distance | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/global_cache.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/global_cache.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 5478 |
| `J.IsInLaningPhase` | — | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua | 5482 |
| `J.IsTormentor` | nTarget | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_arc_warden.lua | 5497 |
| `J.IsDoingTormentor` | bot | — | sim | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua | 5505 |
| `J.IsLocationInChrono` | loc | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_broodmother.lua<br>bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_faceless_void.lua | 5509 |
| `J.IsLocationInBlackHole` | loc | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_broodmother.lua<br>bots/BotLib/hero_disruptor.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_invoker.lua | 5535 |
| `J.IsEnemyChronosphereInLocation` | loc | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_phoenix.lua<br>bots/BotLib/hero_primal_beast.lua<br>bots/BotLib/hero_windrunner.lua<br>bots/mode_roam_generic.lua | 5551 |
| `J.IsEnemyBlackHoleInLocation` | loc | — | sim | bots/BotLib/hero_kez.lua<br>bots/BotLib/hero_phoenix.lua<br>bots/BotLib/hero_primal_beast.lua<br>bots/BotLib/hero_windrunner.lua<br>bots/mode_roam_generic.lua | 5567 |
| `J.IsLocationInArena` | loc, radius | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_mars.lua<br>bots/BotLib/hero_rattletrap.lua<br>bots/BotLib/hero_undying.lua | 5584 |
| `J.GetMeepos` | — | — | sim | bots/BotLib/hero_meepo.lua | 5611 |
| `J.IsMeepoClone` | hero | — | sim | bots/BotLib/hero_abyssal_underlord.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_keeper_of_the_light.lua<br>bots/BotLib/hero_life_stealer.lua<br>bots/BotLib/hero_marci.lua | 5627 |
| `J.DoesSomeoneHaveModifier` | nUnitList, modifierName | — | sim | bots/BotLib/hero_phoenix.lua | 5655 |
| `J.NumHumanBotPlayersInTeam` | — | — | sim | bots/FunLib/aba_push.lua<br>bots/FunLib/aba_role.lua<br>bots/FunLib/utils.lua<br>bots/mode_farm_generic.lua<br>bots/mode_laning_generic.lua | 5669 |
| `J.GetEnemiesAroundAncient` | bot, nRadius | — | sim | bots/FunLib/override_generic/mode_laning_generic.lua<br>bots/mode_laning_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_side_shop_generic.lua | 5684 |
| `J.DoesUnitHaveTemporaryBuff` | hUnit | — | sim | bots/mode_side_shop_generic.lua | 5688 |
| `J.GetEnemiesAroundLoc` | vLoc, nRadius | — | sim | bots/BotLib/hero_invoker.lua<br>bots/FunLib/aba_push.lua<br>bots/ability_item_usage_generic.lua<br>typescript/bots/FunLib/aba_push.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 5706 |
| `J.GetInventoryNetworth` | — | — | sim | bots/FunLib/global_cache.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/global_cache.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 5775 |
| `J.FindEnemyUnit` | name | — | sim | bots/mode_roam_generic.lua | 5824 |
| `J.GetHumanPing` | — | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/utils.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_roshan_generic.lua | 5837 |
| `J.IsStaleARDMHero` | cachedBot, cachedName | — | sim | bots/ability_item_usage_generic.lua<br>bots/item_purchase_generic.lua | 5861 |
| `J.ModeAnnounce` | bot, locKey, cooldown | — | sim | bots/mode_assemble_generic.lua<br>bots/mode_roshan_generic.lua | 5890 |
| `J.HasAbility` | bot, abilityName | — | sim | bots/BotLib/hero_brewmaster.lua<br>bots/FretBots/DataTables.lua | 5902 |
| `J.IsHumanInLoc` | vLoc, nRadius | — | sim | — | 5916 |
| `J.GetCurrentRoshanLocation` | — | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_dark_seer.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_furion.lua | 5933 |
| `J.GetTormentorLocation` | team | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_dark_seer.lua<br>bots/BotLib/hero_faceless_void.lua<br>bots/BotLib/hero_furion.lua | 5943 |
| `J.GetTormentorWaitingLocation` | team | — | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/global_cache.lua<br>bots/mode_side_shop_generic.lua<br>typescript/bots/FunLib/aba_defend.ts<br>typescript/bots/FunLib/global_cache.ts | 5953 |
| `J.IsClosestToDustLocation` | bot, loc | — | sim | bots/ability_item_usage_generic.lua | 5964 |
| `J.GetXUnitsTowardsLocation2` | iLoc, tLoc, nUnits | — | sim | bots/ability_item_usage_generic.lua | 5995 |
| `J.IsUnitWillGoInvisible` | unit | — | sim | bots/ability_item_usage_generic.lua | 6000 |
| `J.HasInvisCounterBuff` | unit | — | sim | bots/ability_item_usage_generic.lua | 6018 |
| `J.GetUnderlordPortal` | — | — | sim | — | 6032 |
| `J.GetTotalEstimatedDamageToTarget` | nUnits, target | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_invoker.lua<br>bots/BotLib/hero_life_stealer.lua<br>bots/BotLib/hero_mars.lua | 6062 |
| `J.GetAliveCoreCount` | nEnemy | — | sim | bots/FunLib/global_cache.lua<br>bots/mode_farm_generic.lua<br>typescript/bots/FunLib/global_cache.ts<br>typescript/bots/FunLib/jmz_func.d.ts | 6078 |
| `J.GetEnemyCountInLane` | lane | — | sim | bots/mode_roam_generic.lua | 6104 |
| `J.GetAllyCountInLane` | lane, nRadius | — | sim | — | 6130 |
| `J.GetManaAfter` | manaCost | — | sim | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_brewmaster.lua | 6147 |
| `J.GetHealthAfter` | hpCost | — | sim | bots/BotLib/hero_enigma.lua<br>bots/ability_item_usage_generic.lua | 6151 |
| `J.GetCreepListAroundTargetCanKill` | target, nRadius, damage, bEnemy, bNeutral, bLaneCreep | — | sim | bots/BotLib/hero_tinker.lua | 6156 |
| `J.GetPushTPLocation` | nLane | — | sim | bots/BotLib/hero_tinker.lua<br>bots/ability_item_usage_generic.lua | 6227 |
| `J.GetDefendTPLocation` | nLane | — | sim | bots/BotLib/hero_tinker.lua<br>bots/ability_item_usage_generic.lua | 6236 |
| `J.GetRandomLocationWithinDist` | sLoc, minDist, maxDist | — | sim | bots/BotLib/hero_techies.lua<br>bots/BotLib/hero_tinker.lua<br>bots/FunLib/aba_push.lua<br>bots/FunLib/minion_lib/illusions.lua<br>typescript/bots/FunLib/aba_push.ts | 6240 |
| `J.GetHeroCountAttackingTarget` | nUnits, target | — | sim | bots/BotLib/hero_chen.lua<br>bots/FunLib/rubick_hero/chen.lua | 6248 |
| `J.GetHighestRightClickDamageHero` | nUnits | — | sim | — | 6266 |
| `J.IsBigCamp` | nUnits | — | sim | bots/BotLib/hero_clinkz.lua<br>bots/BotLib/hero_viper.lua<br>bots/FunLib/rubick_hero/clinkz.lua | 6286 |
| `J.GetETAWithAcceleration` | dist, speed, accel | — | sim | bots/BotLib/hero_techies.lua | 6304 |
| `J.GetTechiesMines` | — | — | sim | — | 6308 |
| `J.GetTechiesMinesInLoc` | loc, nRadius | — | sim | bots/BotLib/hero_techies.lua | 6323 |
| `J.CheckBitfieldFlag` | bitfield, flag | — | sim | bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_techies.lua<br>bots/FunLib/minion_lib/minion_with_skill.lua | 6339 |
| `J.GetPowerCogsCountInLoc` | loc, nRadius | — | sim | bots/FunLib/aba_special_units.lua | 6343 |
| `J.HasPowerTreads` | bot | — | sim | bots/BotLib/hero_luna.lua<br>bots/BotLib/hero_viper.lua | 6358 |
| `J.GetLanePartner` | bot | — | sim | bots/item_purchase_generic.lua | 6370 |
| `J.IsEnemyHero` | hero | — | sim | — | 6392 |
| `J.AddAvoidanceZone` | locationR, durationSec | — | sim | — | 6404 |
| `J.GetClosestAllyHero` | bot | — | sim | — | 6417 |
| `J.hasValue` | tab, val | — | sim | — | 6436 |
| `J.CheckBotIdleState` | — | — | sim | bots/mode_team_roam_generic.lua | 6451 |
| `J.AreTreesBetween` | bot, loc, r | — | sim | bots/BotLib/hero_shredder.lua | 6521 |
| `J.VectorTowards` | vStart, vTowards, nDistance | — | sim | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/ability_item_usage_generic.lua | 6558 |
| `J.VectorAway` | vStart, vTowards, nDistance | — | sim | bots/BotLib/hero_beastmaster.lua<br>bots/BotLib/hero_keeper_of_the_light.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 6563 |
| `J.GetAngleFromDotProduct` | dot | — | sim | — | 6568 |
| `J.IsUnitTargetedByTower` | hUnit, bTeam | — | sim | bots/BotLib/hero_dragon_knight.lua<br>bots/BotLib/hero_largo.lua | 6572 |
| `J.GetBestRetreatTree` | bot, nCastRange | — | sim | bots/BotLib/hero_shredder.lua | 6585 |
| `J.GetBestTree` | bot, enemyLoc, enemy, nCastRange, hitRadios | — | sim | bots/BotLib/hero_shredder.lua | 6615 |
| `J.GetUltLoc` | bot, target, nManaCost, nCastRange, s | — | sim | bots/BotLib/hero_shredder.lua | 6655 |
| `J.ShouldChaseForKill` | bot, target | — | sim | bots/mode_farm_generic.lua<br>bots/mode_laning_generic.lua<br>bots/mode_roam_generic.lua | 6694 |
| `J.GetSafeNeutralCreeps` | bot, radius | — | sim | bots/mode_farm_generic.lua<br>bots/mode_laning_generic.lua | 6718 |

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
| `IsValidUnit` | hUnit | — | não | bots/BotLib/hero_abaddon.lua<br>bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_ancient_apparition.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_axe.lua | 33 |
| `Generic.OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 37 |
| `Generic.OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua | 38 |
| `GetActualDesire` | nDesire | — | não | bots/FunLib/override_generic/mode_attack_generic.lua | 43 |
| `Generic.GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 50 |
| `Generic.Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 172 |
| `dispatch` | source, priority, intent | — | não | bots/FunLib/override_generic/mode_attack_generic.lua | 193 |
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 287 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 288 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 289 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua | 290 |
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 292 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 293 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 294 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua | 295 |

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
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 59 |
| `GetDesireHelper` | — | — | não | bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua<br>bots/mode_secret_shop_generic.lua | 68 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_rune_generic.lua | 530 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_outpost_generic.lua | 534 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 543 |
| `X.IsNearLaneFront` | bot | — | não | bots/BotLib/hero_skeleton_king.lua | 946 |
| `X.IsUnitAroundLocation` | vLoc, nRadius | — | não | bots/mode_rune_generic.lua | 960 |
| `X.CouldBlade` | bot, nLocation | — | não | — | 975 |
| `X.CouldBlink` | bot, nLocation | — | não | bots/mode_rune_generic.lua | 1008 |
| `X.IsLocCanBeSeen` | vLoc | — | não | — | 1079 |
| `PickOneAnnouncer` | — | — | não | bots/mode_laning_generic.lua | 1096 |
| `AnnounceMessages` | — | — | não | bots/mode_laning_generic.lua | 1108 |
| `X.ShouldRun` | bot | — | não | bots/mode_retreat_generic.lua | 1152 |
| `X.IsThereT3Detroyed` | — | — | não | — | 1413 |

## `bots/mode_laning_generic.lua`

| Função | Parâmetros | Retorno | Exportada | Chamada por | Linha |
|---|---|---|---|---|---|
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 33 |
| `GetFurthestEnemyAttackRange` | enemyList | — | não | bots/FunLib/override_generic/mode_laning_generic.lua | 147 |
| `GetBestLastHitCreep` | hCreepList | — | não | bots/FunLib/override_generic/mode_laning_generic.lua | 161 |
| `GetBestDenyCreep` | hCreepList | — | não | — | 181 |
| `GetBestHarassTarget` | nEnemyList, nRange | — | não | — | 194 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 242 |
| `submit` | source, priority, intent | — | não | — | 246 |
| `PickOneAnnouncer` | — | — | não | bots/mode_farm_generic.lua | 382 |
| `AnnounceMessages` | — | — | não | bots/mode_farm_generic.lua | 393 |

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
| `DoTrample` | vLoc | — | não | — | 789 |
| `TrampleToBase` | — | — | não | — | 798 |
| `ThinkGeneralRoaming` | — | — | não | — | 804 |
| `GeneralReactToStackedDebuff` | enemyHeroName | — | não | — | 979 |
| `MoveAwayFromTarget` | target, keepDistance | — | não | — | 992 |
| `ActualGankDesire` | — | — | não | — | 1002 |
| `SetupTwinGates` | — | — | não | — | 1018 |
| `ThinkActualGankingInLanes` | — | — | não | — | 1035 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_rune_generic.lua | 1076 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 1079 |
| `IsInHealthyState` | — | — | não | — | 1087 |
| `CheckLaneToGank` | botPosition | — | não | — | 1091 |
| `HasSufficientMana` | nMana | — | não | — | 1185 |
| `GetGateNearLane` | laneLoc | — | não | — | 1189 |
| `TinkerWaitInBaseAndHeal` | — | — | não | — | 1204 |
| `GetMortimerKissesTarget` | — | — | não | — | 1215 |
| `ConsiderUseTango` | — | — | não | — | 1252 |
| `ConsiderWaitInBaseToHeal` | — | — | não | — | 1288 |
| `ConsiderHeroMoveOutsideFountain` | — | — | não | — | 1330 |
| `CanBeAffectedByChainFrost` | — | — | não | — | 1362 |
| `ConsiderGeneralRoamingInConditions` | — | — | não | — | 1377 |
| `GetTargetEnemy` | unitName | — | não | — | 1662 |
| `CheckHighPriorityChannelAbility` | abilityName | — | não | — | 1683 |
| `<anon>` | — | — | não | — | 1691 |
| `<anon>` | — | — | não | — | 1695 |
| `<anon>` | — | — | não | — | 1699 |
| `<anon>` | — | — | não | — | 1703 |
| `<anon>` | — | — | não | — | 1707 |
| `<anon>` | — | — | não | — | 1711 |
| `<anon>` | — | — | não | — | 1721 |
| `<anon>` | — | — | não | — | 1733 |
| `<anon>` | — | — | não | — | 1737 |
| `<anon>` | — | — | não | — | 1764 |
| `<anon>` | — | — | não | — | 1776 |
| `<anon>` | — | — | não | — | 1780 |
| `<anon>` | — | — | não | — | 1788 |
| `<anon>` | — | — | não | — | 1792 |
| `<anon>` | — | — | não | — | 1814 |
| `<anon>` | — | — | não | — | 1829 |
| `<anon>` | — | — | não | — | 1841 |
| `<anon>` | — | — | não | — | 1860 |
| `<anon>` | — | — | não | — | 1871 |
| `<anon>` | — | — | não | — | 1882 |
| `<anon>` | — | — | não | — | 1893 |
| `<anon>` | — | — | não | — | 1904 |
| `<anon>` | — | — | não | — | 1907 |
| `<anon>` | — | — | não | — | 1917 |
| `<anon>` | — | — | não | — | 1928 |
| `<anon>` | — | — | não | — | 1965 |
| `<anon>` | — | — | não | — | 2000 |
| `<anon>` | — | — | não | — | 2016 |
| `<anon>` | — | — | não | — | 2028 |
| `<anon>` | — | — | não | — | 2040 |
| `<anon>` | — | — | não | — | 2056 |
| `<anon>` | — | — | não | — | 2069 |
| `<anon>` | — | — | não | — | 2081 |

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
| `SetStickyTarget` | t | — | não | — | 55 |
| `CapForLanePush` | desire | — | não | — | 66 |
| `GetDesire` | — | — | não | bots/--mode_item_generic.lua<br>bots/BotLib/hero_muerta.lua<br>bots/FunLib/aba_special_units.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/FunLib/override_generic/mode_laning_generic.lua | 74 |
| `GetDesireHelper` | — | — | não | bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_retreat_generic.lua<br>bots/mode_roam_generic.lua<br>bots/mode_roshan_generic.lua | 85 |
| `X.GetLastHitCreep` | — | — | não | — | 330 |
| `HasModifierThatNeedToAvoidEffects` | — | — | não | — | 366 |
| `ConsiderHelpAlly` | — | — | não | — | 378 |
| `OnStart` | — | — | não | bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua<br>bots/mode_outpost_generic.lua<br>bots/mode_roam_generic.lua | 411 |
| `OnEnd` | — | — | não | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 413 |
| `Think` | — | — | não | bots/BotLib/hero_muerta.lua<br>bots/Buff/Timers.lua<br>bots/FretBots/Timers.lua<br>bots/FunLib/aba_minion.lua<br>bots/FunLib/aba_special_units.lua | 424 |
| `X.SupportFindTarget` | — | — | não | — | 499 |
| `X.CarryFindTarget` | — | — | não | — | 611 |
| `X.HasHumanAlly` | bot | — | não | — | 967 |
| `X.IsCreepTarget` | nUnit | — | não | — | 993 |
| `X.IsValid` | u | — | não | bots/BotLib/hero_alchemist.lua<br>bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_axe.lua<br>bots/BotLib/hero_bane.lua | 1025 |
| `X.GetAttackDamageToCreep` | bot | — | não | — | 1027 |
| `X.CanNotUseAttack` | b | — | não | — | 1044 |
| `X.WillBreakInvisible` | b | — | não | bots/ability_item_usage_generic.lua | 1050 |
| `X.CanBeAttacked` | unit | — | não | bots/BotLib/hero_antimage.lua<br>bots/BotLib/hero_arc_warden.lua<br>bots/BotLib/hero_brewmaster.lua<br>bots/BotLib/hero_bristleback.lua<br>bots/BotLib/hero_broodmother.lua | 1061 |
| `X.GetEnemyCourier` | b, nRadius | — | não | — | 1072 |
| `X.WeakestUnitExceptRangeCanBeAttacked` | bHero, bEnemy, nRange, nRadius, bot | — | não | — | 1089 |
| `X.GetNearbyLastHitCreep` | ignorAlly, bEnemy, nDamage, nRadius, bot | — | não | — | 1120 |
| `X.GetExceptRangeLastHitCreep` | bEnemy, nDamage, nRange, nRadius, bot | — | não | — | 1182 |
| `X.IsLastHitCreep` | nCreep, nDamage | — | não | — | 1206 |
| `X.GetLastHitHealth` | bot, nCreep | — | não | — | 1225 |
| `X.IsAllysTarget` | unit | — | não | bots/BotLib/hero_drow_ranger.lua<br>bots/BotLib/hero_huskar.lua<br>bots/BotLib/hero_lich.lua<br>bots/BotLib/hero_phantom_lancer.lua<br>bots/BotLib/hero_shadow_shaman.lua | 1240 |
| `X.IsEnemysTarget` | unit | — | não | — | 1258 |
| `X.CanAttackTogether` | bot | — | não | — | 1272 |
| `X.GetMostDamageUnit` | nUnits | — | não | — | 1286 |
| `X.GetCanTogetherCount` | nAllies | — | não | — | 1306 |
| `X.IsOthersTarget` | nUnit | — | não | — | 1321 |
| `X.CanBeInVisible` | bot | — | não | — | 1366 |
| `X.UpdateCommonCamp` | creep, AvailableCamp | — | não | bots/mode_farm_generic.lua | 1402 |
| `X.ConsiderHelpWhenCoreIsTargeted` | — | — | não | — | 1420 |
| `X.IsModeSuitToHitCreep` | b | — | não | — | 1448 |
| `X.IsMostAttackDamage` | b | — | não | — | 1466 |
| `X.ShouldNotRetreat` | b | — | não | — | 1478 |
| `X.ShouldAttackTowerCreep` | b | — | não | — | 1540 |
| `ItemOpsDesire` | — | — | não | — | 1615 |
| `ItemOpsThink` | — | — | não | — | 1664 |
| `GoPickUpItem` | goPickItem | — | não | — | 1685 |
| `SwapSmokeSupport` | — | — | não | — | 1697 |
| `TrySwapInvItemForClarity` | — | — | não | — | 1720 |
| `TrySwapInvItemForFlask` | — | — | não | — | 1738 |
| `TrySwapInvItemForSmoke` | — | — | não | — | 1757 |
| `TrySwapInvItemForMoonshard` | — | — | não | — | 1776 |
| `TrySwapInvItemForCheese` | — | — | não | — | 1795 |
| `TrySwapInvItemForRefresherShard` | — | — | não | — | 1816 |
| `TrySellOrDropItem` | — | — | não | — | 1836 |
| `J.FindLeastExpensiveItemSlot` | — | — | sim | — | 1863 |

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
| `GetClosestAllyPos` | tPosList: number[], vLocation: Vector | number | não | bots/FunLib/aba_defend.lua | 284 |
| `GetFurthestBuildingOnLane` | lane: Lane | [Unit | any, number, number] | sim | bots/FunLib/aba_defend.lua | 307 |
| `GetFurthestBuildingOnLaneHelper` | lane: Lane | [Unit | any, number, number] | sim | bots/FunLib/aba_defend.lua | 320 |
| `IsThereNoTeammateTravelBootsDefender` | bot: Unit | boolean | não | bots/FunLib/aba_defend.lua | 386 |
| `ShouldDefend` | bot: Unit, hBuilding: Unit \| null, nRadius: number | boolean | sim | bots/FunLib/aba_defend.lua<br>bots/mode_team_roam_generic.lua | 397 |
| `ConsiderPingedDefend` | bot: Unit, lane: Lane, desire: number, building: Unit \| null, tier: number, nEffAllies: number, nEnemies: number | void | não | bots/FunLib/aba_defend.lua | 530 |
| `GetDefendDesire` | bot: Unit, lane: Lane | BotModeDesire | sim | bots/FunLib/aba_defend.lua<br>bots/mode_defend_tower_bot_generic.lua<br>bots/mode_defend_tower_mid_generic.lua<br>bots/mode_defend_tower_top_generic.lua | 566 |
| `GetDefendDesireHelper` | bot: Unit, lane: Lane | BotModeDesire | sim | bots/FunLib/aba_defend.lua | 593 |
| `DefendThink` | bot: Unit, lane: Lane | void | sim | bots/FunLib/aba_defend.lua<br>bots/mode_defend_tower_bot_generic.lua<br>bots/mode_defend_tower_mid_generic.lua<br>bots/mode_defend_tower_top_generic.lua | 896 |
| `OnEnd` | — | void | sim | bots/FunLib/aba_defend.lua<br>bots/FunLib/override_generic/mode_attack_generic.lua<br>bots/mode_assemble_generic.lua<br>bots/mode_attack_generic.lua<br>bots/mode_farm_generic.lua | 1195 |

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
