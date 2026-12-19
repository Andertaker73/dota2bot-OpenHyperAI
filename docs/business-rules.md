# Auditoria de regras de negócio e proposta de árbitro de ações

> Auditoria do código atual em `typescript/bots/FunLib/`, `bots/FunLib/` e
> `bots/mode_*.lua`. Os valores abaixo foram lidos do código; esta página
> descreve o comportamento observado, não substitui nem corrige as regras.

## 1. Escopo e fontes de verdade

- `typescript/bots/FunLib/aba_push.ts` e `aba_defend.ts` são as fontes de
  Push/Defend. Os arquivos `bots/FunLib/aba_push.lua` e
  `bots/FunLib/aba_defend.lua` são gerados: não devem ser editados diretamente.
- Os modos em `bots/mode_*.lua` são Lua puro, incluindo Laning, Farm, Roam,
  Retreat, Team Roam e Attack.
- `bots/FunLib/action_gates.lua` implementa os gates. `jmz_func.lua` apenas
  os agrega e expõe como `J.*`.
- Os limiares simbólicos (`BOT_MODE_DESIRE_*`) são constantes do runtime
  Dota; os números literais abaixo são os valores explícitos encontrados no
  projeto. Não se deve inferir equivalência entre `BOT_MODE_DESIRE_*` e
  números sem validar as constantes do runtime.
- O documento cobre os limiares que afetam seleção de modo, cap/floor de
  desejo e bloqueio/interrupção de ações. Números usados apenas para distância,
  dano ou pesos internos estão incluídos quando alteram diretamente essas
  decisões, não como inventário de toda constante de combate dos arquivos.

## 2. Desejos e limiares por modo

### 2.1 Push

Fontes: `aba_push.ts` (`GetPushDesire`, `GetPushDesireHelper`) e os três
wrappers Lua `mode_push_tower_{top,mid,bot}_generic.lua`.

| Regra observada | Limiar/resultado |
|---|---|
| Unidade elegível | Herói vivo, não ilusório/invulnerável; nível mínimo 3. |
| Push em grupo | Normalmente requer ao menos 2 aliados no raio de 1500. Com menos aliados próximos, pode juntar-se a um grupo já ativo se houver 2+ outros heróis aliados vivos no modo Push da mesma lane, HP do bot >=0.35 e ameaça global à base abaixo de `Inner`; caso contrário retorna `BOT_MODE_DESIRE_VERYLOW`. |
| Desejo residual | `BOT_MODE_DESIRE_EXTRA_LOW = 0.02`; fallback `VERYLOW` na lane do meio, `0.02` nas outras lanes. |
| Início com adversários humanos | Até 7 minutos (`StartToPushTime`) retorna `0.02`. |
| Pressão humana em outra lane | Cap do desejo em `0.55`; mesma lane ou estado de finish permite cap mínimo `0.94`. |
| Cap-base | `0.92 + (Force_Group_Push_Level - 1) * 0.06`; em finish/T3 ou barracks já destruído, `0.99`. O parâmetro de grupo é limitado a 1–3. |
| Ameaça à base aliada | Ameaça global nível `>=2` reduz para `EXTRA_LOW` apenas o respondedor designado. Torre tier >=2 danificada com >=2 inimigos próximos também reduz para `EXTRA_LOW`, exceto durante finish. |
| Segurança de push | Vantagem significativa: networth `>15000` ou vantagem de nível `>2`. Powerplay forte: finish, T3/rax inimigo destruído, inimigo morto, networth `>8000` ou vantagem de nível `>1`; nesses casos o cap pode subir a `0.98`. |
| Bot com HP baixo | HP `<0.35` limita o cap a `0.25`. |
| Empate 5v5 / sem vantagem | Cap `0.41`. |
| Inimigos perto | Se houver inimigo no raio 900, sem finish/vantagem e allies >= inimigos, cap `0.3`. |
| Outras decisões de desejo | Inimigos na base aliada e falta de aliados: cap `0.65`; espera por itens/habilidades importantes: cap `0.5`; inimigo morto aumenta o bônus e permite cap `0.98`/`0.99`; alvo Ancient próximo pode retornar desejo remapeado até `0.98`; ping aliado de ataque à torre válida retorna `0.9`. |

O cálculo final usa a vantagem numérica, bônus de Aegis (`+0.3`), networth
(remapeado de `3000..20000` para `0..1.5`), nível (`0..8` para `0..0.8`),
diferença de tamanho de grupo (`1..3` para `0.1..0.4`) e HP do bot, limitado
por `nMaxDesire`.

### 2.2 Defend

Fontes: `aba_defend.ts` (`ShouldDefend`, `GetDefendDesire`,
`GetDefendDesireHelper`, `DefendThink`) e os wrappers
`mode_defend_tower_{top,mid,bot}_generic.lua`.

| Regra observada | Limiar/resultado |
|---|---|
| Elegibilidade/nível | Herói vivo, não ilusório/invulnerável. Sem ameaça de base, bot abaixo do nível 3 retorna `NONE`; há filtros de nível por posição para bots fora da lane e a mais de 3000 do destino (pos. 1/2: nível 6; pos. 3: 5; pos. 4/5: 4). Esses bloqueios relaxam em ameaça de base nível `>=2`. |
| Cap em combate próximo | Com base segura, inimigos e aliados no raio 900 em números iguais/favoráveis limita desejo a `min(0.3, MODERATE)`. |
| Classificação de ameaça | `GetBaseThreatLevel() >=2` ativa ameaça; `>=3` é severa. A resposta é limitada a respondedores designados. |
| Pânico / ameaça humana | Pressão humana na lane gera piso `0.9`; respondedor em ameaça de base gera piso `0.9`, ou `0.97` se severa. |
| Ping humano | Ping normal em torre válida, janela de 5 s e distância de 800 gera piso `0.95`. |
| Caps | `MAX_DESIRE_CAP = 0.98`; há bônus de `0.1` quando `ShouldDefend` ou ameaça de base se aplica, limitado a `1.0`. No cálculo, o piso de entrada é `LOW` quando deve defender/ameaça ativa, senão `VERYLOW`. |
| Defesa urgente contra creeps | `ShouldDefend` força retorno verdadeiro com 3+ creeps próximos a uma estrutura ou 1+ creep perto do Ancient (raio 1200). |
| Diminuição por chase | Com base segura, alvo herói abaixo de `0.6` HP, bot com mais HP e distância `<1500`: desejo multiplicado por `0.4`. |
| Prédio externo quase perdido | Sem ameaça de base, não sacrifica por T1 com HP `<=0.15` nem T2 com HP `<=0.1`; essa regra não exclui prédios de base/Ancient. |
| Dano recente / distância | Fora da ameaça de base, dano recente reduz desejo em `0.4`; em desvantagem local pode limitar a `LOW`. Sem TP e a mais de 4000, pode aplicar mais redução (multiplicador `0.5` e remapeamento de distância). |

O resultado usa o desejo da lane e urgência do prédio, remapeados pelo HP do
bot entre `0.75` e `0.2`. O piso de ameaça só é aplicado ao respondedor que
passou por `ShouldDefend`; isso evita que todos os bots abandonem a ação atual.

### 2.3 Farm

Fonte: `bots/mode_farm_generic.lua` (`GetDesire`, `GetDesireHelper`,
`Think`, `OnStart`, `OnEnd`).

| Regra observada | Limiar/resultado |
|---|---|
| Bloqueios iniciais | `NONE` na fase de laning, antes de 50 s, morto, durante Roshan/Tormentor (com exceções de clone), e quando certos modos ativos (Retreat, Rune, Ward, Outpost etc.) têm desejo `>0`. Ping de defesa recente nos últimos 5 s também retorna `NONE`. |
| Corrida/urgência de compra | `ShouldRun()` retorna desejo `BOT_MODE_DESIRE_ABSOLUTE * 1.1`; `Action_ClearActions(true)` continua limpando a ação atual diretamente ao entrar nessa corrida. |
| Cap gradual | Desejo de farm cresce de `0.35` para `0.5`, entre 10–20 min (normal) ou 8–14 min (Turbo). |
| Farm de lane | Desejo remapeia HP `0.2..0.7` para `0.4..HIGH`, limitado pelo cap gradual. Fallback de lane segura: `0.35..HIGH`, também limitado pelo cap. |
| Farm de acampamento | HP `0.2..0.7` remapeado de `0.4..VERYHIGH`, limitado pelo cap. Se HP absoluto `<=200`, retorna `VERYLOW`. |
| Midas | Em área aliada e com Midas utilizável, HP `0.2..0.7` remapeia `MODERATE..VERYHIGH`. |
| Exclusões de push/defesa | Torre tier >=2/tier 3 danificada com ao menos 2 inimigos no raio 1400 força `NONE`; defesa ativa com desejo `>=0.75` e aliados no local também posterga farm. |
| Outros caminhos | Late game/core/nível >=18 pode retornar `min(LOW, farmCap)`; quando o time satisfaz condições de avanço, o modo ainda pode ser bloqueado por 15 s após assemble ou por atividade em equipe. |

### 2.4 Laning

Fonte: `bots/mode_laning_generic.lua` (o override em
`bots/FunLib/override_generic/mode_laning_generic.lua` replica o mesmo código
de Laning).

**Desejo do modo (`GetDesire`)**

- Se HP `<0.45` e `nInRangeEnemy` não vazio, retorna `NONE`.
- Se houve dano de herói nos últimos 5 s e inimigos vistos no raio 800,
  retorna `NONE` se não estiver mais forte ou estiver fora da lane (`>700`)
  com HP `<0.7`.
- Durante laning, last hit disponível pode retornar `0.9`; em 1v1 mid/modo
  especial retorna `1`.
- Progressão por tempo/nível: `0.268` até 10 s; `0.446` até 9 min e nível
  `<=7`; `0.369` até 12 min e nível `<=11`; `0.2` até nível `<=14` com
  networth médio dos cores `<7000`; caso contrário `0.01`.
- Inimigo com HP `<0.4` ou desabilitado, isolado (até 1 aliado perto), pode
  gerar desejo remapeado de HP do bot `0.2..0.6` para `NONE..HIGH`.

**Prioridade de ações em `Think`**

1. `ShouldChaseForKill` no alvo apropriado;
2. deny: ataca creep aliado ou move até deny em progresso;
3. last hit inimigo: respeita aliado humano na mesma lane e não persegue além
   de `attackRange + 300`;
4. harass: ataque no alcance; perseguição até `attackRange + 200`, ou até
   1200 para alvo com HP `<0.15`;
5. ataca neutro próximo (raio 800) se humano aliado não estiver farmando ali;
6. posiciona na frente da lane.

Os critérios locais de harass incluem alvo com HP `<0.15`, `<0.4` ou
desabilitado, HP próprio `<0.35` como condição para rejeitar troca em
desvantagem, e ally/enemy balance no raio 700. São decisões de alvo/ação,
não desejo do modo.

### 2.5 Roam e Team Roam

Fontes: `bots/mode_roam_generic.lua` e `bots/mode_team_roam_generic.lua`.

**Roam**

- Uma Bounty Rune visível a menos de 2500 retorna `HIGH`.
- Uso de Tango, espera de cura do Tinker e várias condições especiais podem
  retornar `ABSOLUTE`; retornos especiais entre `0` e `1` são limitados a
  `0..0.99`.
- `Think` primeiro tenta `ShouldChaseForKill`, depois `CanNotUseAction`, depois
  `IsBotThinkingMeaningfulAction`, e então chama roaming individual, geral e
  gank.
- Gank durante laning requer, entre outros filtros, mid nível >=6, HP `>0.7`,
  MP `>0.5`, ou suporte nível >3, HP `>0.6`, MP `>0.5`. Não seleciona gank se
  estiver ocupado por inimigos no raio 800, se lane for própria, se faltar
  mana 300, se estiver longe `>4000` sem TP ou se número inimigo exceder
  aliados em mais de 1 sem vantagem.
- O desejo de gank é remapeado por distância `4000..600` de `MODERATE..HIGH`,
  recebe `+0.1` em igualdade/superioridade numérica e é limitado a
  `VERYHIGH`.

**Team Roam**

- `GetDesire` aplica cap `0.72` se o desejo superar `0.9` durante laning ou
  quando o bot está pushando; fora disso mantém o valor calculado.
- Se a detecção de ociosidade tiver uma recuperação pendente e o desejo normal
  de Team Roam for menor que `BOT_MODE_DESIRE_LOW`, `GetDesire` usa
  `BOT_MODE_DESIRE_LOW` como fallback. Isso deixa desejos superiores, como
  Retreat/Defend, prevalecerem.
- A detecção em `GetDesireHelper` apenas registra a recuperação. O
  `Think()` selecionado executa a limpeza e o reposicionamento; `MustReactNow`,
  cast/canalização, ataque ou uma ação atual não ociosa impedem essa recuperação.
- Usa lock de alvo de `1.2 s`. O `Think` começa com `CanNotUseAction` e executa
  várias rotinas de item, ataque e movimento.
- A função interna `GetDesireHelper` atualiza `laneToPush` e `laneToDefend`,
  além de calcular intenções de suporte/assistência; seus retornos variam por
  situação, inclusive `0.3`, `0.65`, `0.85`, `0.95` e `1.0` conforme critérios
  no arquivo.

### 2.6 Retreat

Fonte: `bots/mode_retreat_generic.lua` (`GetDesire`, `GetDesireHelper`,
`X.LowChanceToRun`, `X.GetUnitDesire`, `X.RetreatWhenTowerTargetedDesire`).

- `modifier_dark_seer_wall_of_replica` força `ABSOLUTE`.
- HP `<0.3`, pelo menos 2 inimigos e dano de herói no último segundo remapeia
  para `HIGH..ABSOLUTE`.
- `LowChanceToRun()` retorna `MODERATE` quando há 3+ inimigos no raio 900,
  número inimigo >= aliado, HP `<0.4`, dano recente, velocidade `<330` e
  oportunidade de kill.
- Sob fountain aura, HP `<=0.9` ou mana `<=0.8` pode gerar recuo; com HP
  `<0.40` e desvantagem numérica, ativa recuo de emergência.
- Durante laning ou HP `<0.35`, calcula dano de creeps previsto em 3 s; se
  exceder `15%` da vida efetiva (HP + regen), escala desejo de `HIGH` a
  `VERYHIGH`.
- Corrida ativa retorna `ABSOLUTE * 1.1`; outros multiplicadores acima de
  `1.0` também aparecem em rotinas especiais.
- O desejo final de `GetUnitDesire` é limitado a `1.0`; inclui penalidades
  `0.25`, `0.2`, `0.3` e `0.75` conforme ameaça, números, buffs e fase de lane.

### 2.7 Attack: interação direta com Laning

Fonte: `bots/mode_attack_generic.lua` (há também
`bots/FunLib/override_generic/mode_attack_generic.lua`).

- `GetDesire` deliberadamente não chama `J.CanNotUseAction`: o comentário
  explica que `HasQueuedAction` pode suprimir a vontade de atacar durante
  laning. `Think` repete os testes de alive, invulnerabilidade, cast,
  canalização e controle, mas não rejeita apenas por fila pendente.
- Na fase de lane, dano previsto de creeps >=`25%` da vida bloqueia ataque.
- Há um caminho especial de caça a alvo vulnerável/isolado que ignora o cap
  normal de `0.42` da lane.

## 3. Interfaces principais observadas

`GetDesire` retorna desejo numérico do modo; `Think` executa ações e não
retorna valor de desejo. Funções auxiliares de seleção normalmente retornam
unidade/posição ou desejo, conforme indicado.

| Arquivo | Função/interface | Parâmetros | Retorno / efeito |
|---|---|---|---|
| `typescript/bots/FunLib/aba_push.ts` | `GetPushDesire(bot, lane)` / `GetPushDesireHelper(bot, lane)` | `Unit`, `Lane` | `BotModeDesire`; computa e publica desejo de push. |
| `typescript/bots/FunLib/aba_push.ts` | `PushThink(bot, lane)` | `Unit`, `Lane` | `void`; aplica gates, seleciona a ação de Push e envia ataques/movimentos pela ponte do árbitro. |
| `typescript/bots/FunLib/aba_push.ts` | `WhichLaneToPush(bot, lane)` | `Unit`, `Lane` | `Lane`; escolhe lane. |
| `typescript/bots/FunLib/aba_push.ts` | `CanBeAttacked(building)`, `FindBestHGTarget(bot, radius, targetLoc?)` | prédio/unidade, bot, raio/local | `boolean` / `Unit \| null`; valida ou seleciona objetivo. |
| `typescript/bots/FunLib/aba_defend.ts` | `ShouldDefend(bot, building, radius)` | `Unit`, `Unit \| null`, raio | `boolean`; determina se este bot deve responder ao prédio. |
| `typescript/bots/FunLib/aba_defend.ts` | `GetDefendDesire(bot, lane)` / `GetDefendDesireHelper(bot, lane)` | `Unit`, `Lane` | `BotModeDesire`; computa e publica desejo de defesa. |
| `typescript/bots/FunLib/aba_defend.ts` | `GetFurthestBuildingOnLane(lane)` | `Lane` | Tupla `[building, urgency multiplier, tier]`. |
| `typescript/bots/FunLib/aba_defend.ts` | `DefendThink(bot, lane)` | `Unit`, `Lane` | `void`; aplica gates e executa TP/movimento/ataque defensivo. |
| `typescript/bots/FunLib/responder_policy.ts` | `GetDesignatedResponders(threatLevel, building)` / `GetBaseThreatLevel()` | nível e prédio opcional | Lista de IDs designados / nível de ameaça; limita quantos bots respondem. |
| `typescript/bots/FunLib/global_cache.ts` | `getGlobalGameState()`, `getGlobalLocationState()`, `getGlobalUnitState()` e funções `getCached*` | contexto opcional conforme função | Snapshots/cache compartilhados usados por Push e Defend; não executam ações. |
| `bots/mode_push_tower_{top,mid,bot}_generic.lua` | `GetDesire()` / `Think()` | nenhum; usa `GetBot()` e lane fixa | Desejo de `Push.GetPushDesire`; `Think` delega para `Push.PushThink`. |
| `bots/mode_defend_tower_{top,mid,bot}_generic.lua` | `GetDesire()` / `Think()` | nenhum; usa `GetBot()` e lane fixa | Desejo de `Defend.GetDefendDesire`; `Think` delega para `Defend.DefendThink`, que mantém a lane de TP enquanto a ameaça local continuar ativa. |
| `bots/mode_laning_generic.lua` | `GetDesire()` / `Think()` | nenhum; estado de bot/mundo | Desejo Laning; `Think` ordena candidatos de deny, last hit, harass, neutro ou posição e envia somente o vencedor à ponte compartilhada. |
| `bots/mode_laning_generic.lua` | `GetBestHarassTarget(enemies, range)` | lista de inimigos, alcance | `Unit \| nil`; melhor alvo de harass pelo score local. |
| `bots/mode_farm_generic.lua` | `GetDesire()` / `GetDesireHelper()` | nenhum | Desejo Farm; helper aplica exclusões, cap e seleção de local/camp. |
| `bots/mode_farm_generic.lua` | `Think()` / `OnStart()` / `OnEnd()` | nenhum | `Think` envia ataques, movimentos, limpezas de `runMode` e a sequência de Blink do Anti-Mage pela ponte. O pedido de `runMode` é marcado em `GetDesire` e consumido apenas no modo ativo; a troca de atributo usa os helpers enfileirados do árbitro, enquanto outros casts de itens/habilidades continuam diretos. Hooks inicializam/resetam estado do modo. |
| `bots/mode_roam_generic.lua` | `GetDesire()` / `GetDesireHelper()` / `Think()` | nenhum | Desejo Roam; `Think` despacha ações compatíveis, incluindo ataques enfileirados de heróis, e limpezas explícitas do Tinker/Spirit Breaker pelo árbitro, preservando `stop`. A retaliação após dano de torre só registra alvo durante a avaliação do desejo e é consumida pelo `Think` ativo; outros casts continuam diretos. |
| `bots/mode_roam_generic.lua` | `ActualGankDesire()` / `CheckLaneToGank(position)` | posição do bot | Desejo; `CheckLaneToGank` guarda lane escolhida em estado do módulo. |
| `bots/mode_rune_generic.lua` | `GetDesire()` / `Think()` | nenhum | Desejo para runas/Wisdom; despacha pelo árbitro movimento comum/direto, ataques, Bottle sem alvo, coleta de runa, Blink e limpeza de fila com `stop=false`. |
| `bots/mode_ward_generic.lua` | `GetDesire()` / `GetDesireHelper()` / `Think()` | nenhum | Seleciona Observer/Sentry e spot seguro; despacha aproximação, plantio e alternância de dispenser pelo árbitro. Mantém gates e timestamps. |
| `bots/mode_assemble_generic.lua` | `GetDesire()` / `Think()` / `OnEnd()` | nenhum | Responde a ping normal recente; `Think` envia movimento ao local de encontro pela ponte. Critérios de desejo, expiração e gates permanecem no modo. |
| `bots/mode_secret_shop_generic.lua` | `GetDesire()` / `GetDesireHelper()` / `Think()` | nenhum | Seleciona loja e valida condições de compra; aproximação/reposicionamento usam a ponte. Mantém critérios, escolha de loja e gates. |
| `bots/mode_side_shop_generic.lua` | `GetDesire()` / `GetDesireHelper()` / `Think()` | nenhum | Coordena ida/espera/ataque ao Tormentor; movimentos comuns/diretos e ataques compatíveis usam a ponte. Chat e ping continuam diretos. |
| `bots/mode_team_roam_generic.lua` | `GetDesire()` / `GetDesireHelper()` / `Think()` | nenhum | Desejo Team Roam; atualiza a flag de ataque a unidades especiais a cada avaliação; recuperação ociosa, ataques, evasão, ataque a unidades especiais e coleta de itens usam a ponte. A coleta de itens ocorre como fallback de baixa prioridade após as ações prioritárias. Casts continuam diretos. |
| `bots/mode_team_roam_generic.lua` | `X.SupportFindTarget()`, `X.CarryFindTarget()` | nenhum | Selecionam alvo para suporte/carry; atualizam estado/alvo. |
| `bots/mode_retreat_generic.lua` | `GetDesire()` / `GetDesireHelper()` | nenhum | Desejo Retreat; não contém `Think()` nem chamadas `Action_*`, então o movimento de recuo permanece sob o comportamento do runtime. `GetDesire` também pode forçar recuo por inventário cheio/ouro. |
| `bots/mode_retreat_generic.lua` | `X.LowChanceToRun()` | nenhum | `boolean`; avalia se recuar perde uma oportunidade de kill. |
| `bots/mode_retreat_generic.lua` | `X.GetUnitDesire(radius)` | raio | Número; desejo adicional por unidade/inimigo próximo. |
| `bots/mode_outpost_generic.lua` | `GetDesire()` / `GetDesireHelper()` / `Think()` | nenhum | Desejo para captura; `Think` mantém gate, posto selecionado e alternância de captura/ataque, despachando movimento, ability-on-entity ou ataque pelo árbitro. |
| `bots/mode_attack_generic.lua` | `Generic.GetDesire()` / `Generic.Think()` | nenhum | Desejo Attack e execução do ataque; teste de fila é diferente do gate comum. |
| `bots/FunLib/action_gates.lua` | `HasQueuedAction(bot)` | `bot` | `boolean`; monitora posição (avanço `>60`), tipo da ação atual e tamanho da fila; após mais de 1 s sem progresso despacha limpeza `stop=true` só para movimento/ataque com alvo inválido, não para ataques em alvos vivos ou outras ações estacionárias. Cast/canalização também impedem limpeza; se dispatch falhar, continua bloqueando. |
| `bots/FunLib/jmz_func.lua` | `J.CheckBotIdleState()` / `J.IsBotIdleRecoveryPending()` | nenhum | Retornam booleanos de detecção/pending; registram recuperação sem emitir ação durante `GetDesire`. |
| `bots/FunLib/jmz_func.lua` | `J.ExecuteBotIdleRecovery()` | nenhum | `boolean`; no Think ativo de Team Roam valida gates, despacha a limpeza `stop=true` e a sequência de ataque-movimento para a lane escolhida. |
| `bots/FunLib/jmz_func.lua` | `J.SetQueueToInvisible(bot)` / `J.SetQueueSwitchPtToINT(bot)` / `J.SetQueueUseSoulRing(bot)` / `J.SetQueuePtToINT(bot, bSoulRingUsed)` | bot; flag opcional | Submetem itens e alternância de Power Treads ao árbitro como sequências enfileiradas; `SetQueuePtToINT` preserva a limpeza anterior com `stop=false`. |
| `bots/FunLib/rubick_utility.lua` | `X.ConsiderStolenSpell(ability)` | habilidade roubada | Avalia caminho genérico do Rubick e submete casts enfileirados por unidade, localização ou sem alvo pelo dispatcher, após a preparação opcional de Power Treads. |
| `bots/FunLib/rubick_hero/{antimage,bounty_hunter,chaos_knight}.lua` | `X.ConsiderStolenSpell(ability)` | habilidade roubada | Submete sequências de Counterspell, Blink, Mana Void, Counterspell Ally, Shuriken Toss e Phantasm pelo dispatcher; Shuriken Toss usa o alvo retornado pelo avaliador. |
| `bots/FunLib/action_gates.lua` | `MustReactNow(bot)` | `bot` | `boolean`; bypass para reação urgente. Não interrompe cast/canalização deliberada. |
| `bots/FunLib/action_gates.lua` | `CanNotUseAction(bot)` | `bot` | `boolean`; `true` bloqueia por morte, fila, invulnerabilidade ou cast, exceto quando `MustReactNow` é verdadeiro. |
| `bots/FunLib/action_gates.lua` | `CanNotUseAbility(bot)` | `bot` | `boolean`; gate de habilidade, também considera fila, silêncio, stun, hex e modificadores. |
| `bots/FunLib/action_gates.lua` | `IsBotBusyChannelingOrStunned(bot)` / `IsTryingtoUseAbility(bot)` | `bot` | `boolean`; estados impeditivos. |
| `bots/FunLib/jmz_func.lua` | Aliases `J.*` | — | Reexporta gates e funções auxiliares; não arbitra ações. |
| `bots/BotLib/hero_bane.lua` / `bots/FunLib/rubick_hero/bane.lua` | avaliação dos casts Q/W/E/R | alvo unitário ou localização conforme a habilidade | Casta os feitiços enfileirados do Bane nativo e roubado pelo dispatcher; a preparação de invisibilidade e Fiends Grip mantém a ordem. |
| `bots/BotLib/hero_invoker.lua` | `X.SkillsComplement()` / `X.CastInvokerSpell(ability, target)` / `X.InvokeSpell(Orb1, Orb2, Orb3)` | contexto do herói; habilidade e alvo/local opcionais | Avalia e executa habilidades de Invoker; invocação, cast, ajustes de orbes, ataques enfileirados e limpeza passam pelo dispatcher como sequências preservando a semântica de `ActionPush_*`, `ActionQueue_*` e `stop=false`. |

## 4. Conflitos e risco de bloqueio observados

1. **Desejo do modo não é prioridade de ação.** O engine seleciona um modo pelo
   desejo; dentro de Laning, existe uma ordem separada de ações. Um retorno de
   desejo alto não garante que o `Think` correspondente consiga emitir a ação.
   `GetPushDesire` é cálculo de desejo: não deve emitir ações; ataques e
   movimentos do Push são despachados no `PushThink` ativo.
2. **Laning emite movimento repetidamente; Attack precisa interromper esse
   movimento.** `mode_attack_generic.lua` registra explicitamente que chamar
   `CanNotUseAction` no `GetDesire` ou usar o mesmo gate no `Think` impediria
   ataque porque a fila do movimento de Laning costuma estar ocupada. Por isso
   Attack exclui `HasQueuedAction` do gate de execução.
3. **Push e Defend usam o gate comum.** `PushThink` e `DefendThink` retornam
   por `CanNotUseAction` (exceto na entrada do modo, quando usam
   `IsBotBusyChannelingOrStunned`). Assim, a ação de Push/Defend pode ser
   bloqueada por fila criada pelo modo anterior. A entrada do modo tenta
   contornar a ação residual; não é uma arbitragem por prioridade.
4. **Farm, Roam e Team Roam também abortam por gate comum.** Seus `Think`
   retornam quando `CanNotUseAction` é verdadeiro. Farm também limpa ações ao
   entrar em corrida (`ShouldRun`), enquanto a maioria dos modos não limpa a
   fila nesse ponto.
5. **`HasQueuedAction` considera qualquer item na fila.** Um único comando
   pendente bloqueia. A limpeza de 1 s só atua quando posição, tipo de ação e
   tamanho da fila permanecem estáveis e a ação é movimento ou ataque com alvo
   inválido; filas estacionárias não classificadas continuam podendo bloquear
   novas ações até progredirem ou o bypass atuar. Uma ordem de movimento válida
   porém parada ainda pode ser confundida com travamento.
6. **Bypass de emergência é deliberadamente limitado.** `MustReactNow` abre o
   gate para dano recente de herói (1.5 s), HP `<0.30` com inimigo a 900,
   certos DoTs/zonas de dano e janela de 0.5 s após TP; primeiro rejeita
   canalização/cast. Não é um classificador geral de “ação de maior
   prioridade”.
7. **Decisões de defesa ocorrem em mais de um lugar.** Desejo de Defend,
   `ShouldDefend`, gate de Push e exclusões de Farm têm regras próprias para
   pressão de base/torre. O código atual reduz parte do conflito via
   `responder_policy.ts`, mas os demais modos ainda decidem independentemente
   quando interromper seu trabalho.
8. **Ações têm efeitos de fila diferentes.** O código usa tanto
   `Action_*` quanto `Action_ClearActions(true)` e ações de ataque com
   `once=true/false`. Não se deve substituir chamadas por um wrapper único sem
   preservar semântica de limpeza, fila, alvo e canalização.

## 5. Proposta: árbitro de intenções em duas fases

### 5.1 Limite do desenho atual

Não existe no repositório um árbitro global nem um hook global que receba
intenções de todos os modos. Há um dispatcher por modo ativo em
`bots/FunLib/action_arbiter.lua` e pela ponte compartilhada, usados por Laning,
Attack, Defend, Push, Farm, Team Roam, Roam solo, Outpost, Ward, Assemble,
Secret Shop, Side Shop, compras/recuperação de itens e pelas ações compatíveis
de Rune. Cada chamada da ponte cria um contexto com um único candidato e o
compara com o último despacho registrado para o bot; isso é preempção
sequencial, não coleta simultânea de intents. Chamadas `Action_*` diretas ainda
não participam.
Os arquivos `mode_*.lua` expõem `GetDesire` e `Think` ao runtime; em
particular, só o modo selecionado executa seu `Think`. Além disso, as rotinas
de ação atuais estão misturadas com os `Think`, enquanto os `GetDesire`
calculam sobretudo um número.

Portanto, criar apenas um módulo e trocar `Action_MoveTo*` por
`Arbiter.Submit()` **não** faria esse módulo comparar todos os modos: ele
receberia somente o modo ativo. A centralização completa exige extrair
provedores de intenção avaliáveis no ciclo de seleção e confirmar um único
ponto de dispatch compatível com o carregamento de modos do runtime.

### 5.2 Fluxo recomendado

1. Cada modo passa a expor um avaliador sem efeitos colaterais, que retorna
   `{ mode, desire, intent }`. A intenção contém ação, alvo/local, prioridade
   semântica, validade curta (`expiresAt`) e motivo.
2. A camada de integração coleta os candidatos do tick atual, escolhe o maior
   `priority` e usa `desire` somente como critério secundário/desempate dentro
   de prioridades equivalentes.
3. O árbitro valida alvo/local e estado do bot uma segunda vez no momento da
   execução; intenções expiradas ou inválidas são descartadas explicitamente.
4. O árbitro preserva cast/canalização/TP e ações não interrompíveis. Só limpa
   ordem obsoleta quando uma intenção de prioridade superior pode preemptar e
   não há ação protegida em andamento. A regra de preempção deve reutilizar
   `MustReactNow` e substituir, gradualmente, o gate binário da fila.
5. `Think` do modo ativo deixa de emitir comandos e delega ao dispatcher. Uma
   etapa inicial pode centralizar apenas dispatch/gates, sem alegar que isso
   já arbitra intenções de modos inativos.

Ordem inicial sugerida, a ser validada com gameplay: emergência de vida/base;
defesa/retirada urgentes; kill seguro; combate/harass; deny/last hit; push;
farm; reposicionamento. O número de prioridade não deve ser confundido com
`BOT_MODE_DESIRE_*`; manter os dois eixos separados evita que `0.9` tenha
significados diferentes entre desejo de modo e urgência de ação.

### 5.3 Exemplo de arquivo centralizador (esqueleto de API)

Este é o contrato pretendido para um árbitro global em
`typescript/bots/FunLib/action_arbiter.ts` (compilado para
`bots/FunLib/action_arbiter.lua`). É um **esqueleto de arquitetura**, não um
drop-in. O módulo Lua existente é um dispatcher por modo ativo e ainda não
implementa o coletor global descrito aqui; a ponte atual compara ações
compatíveis emitidas no mesmo `DotaTime`, mas não coleta desejos de modos
inativos antes da seleção feita pelo runtime.

```ts
import { Unit, Vector } from "bots/ts_libs/dota";

export type ActionIntent =
    | { kind: "attack"; target: Unit; once: boolean }
    | { kind: "move"; location: Vector };

export type Candidate = {
    source: string;
    priority: number;
    desire: number;
    expiresAt: number;
    intent: ActionIntent;
};

const candidates: Record<number, Candidate[]> = {};

export function Submit(bot: Unit, candidate: Candidate): void {
    const id = bot.GetPlayerID();
    if (candidates[id] == null) candidates[id] = [];
    candidates[id].push(candidate);
}

export function Resolve(bot: Unit): Candidate | null {
    const id = bot.GetPlayerID();
    const current = candidates[id] || [];
    candidates[id] = [];

    let winner: Candidate | null = null;
    for (const candidate of current) {
        if (candidate.expiresAt < DotaTime()) continue;
        if (
            winner == null ||
            candidate.priority > winner.priority ||
            (candidate.priority === winner.priority && candidate.desire > winner.desire)
        ) {
            winner = candidate;
        }
    }

    return winner;
}

export function Execute(bot: Unit, candidate: Candidate): void {
    if (!bot.IsAlive() || bot.IsCastingAbility() || bot.IsChanneling()) return;

    if (candidate.intent.kind === "attack") {
        const target = candidate.intent.target;
        if (!target.IsAlive()) return;
        bot.SetTarget(target);
        bot.Action_AttackUnit(target, candidate.intent.once);
        return;
    }

    bot.Action_MoveToLocation(candidate.intent.location);
}
```

O esqueleto deliberadamente não limpa a fila. A política de preempção deve ser
implementada após definir prioridades de emergência e proteger cast/channel/TP;
limpar a fila para toda intenção seria capaz de cancelar ações válidas.
Também é necessário estabelecer quando `candidates` é reiniciado por tick e
garantir que cada provedor só submeta uma intenção válida por bot/tick.

### 5.4 Exemplo de adaptação de Laning

**TRECHO ATUAL** — `bots/mode_laning_generic.lua` executa diretamente a ação
escolhida:

```lua
local denyCreep, denyMoveToCreep = GetBestDenyCreep(nAllyCreeps)
if J.IsValid(denyCreep) then
    if GetUnitToUnitDistance(bot, denyCreep) > botAttackRange then
        bot:Action_MoveToUnit(denyCreep)
        return
    end
    bot:SetTarget(denyCreep)
    bot:Action_AttackUnit(denyCreep, true)
    return
elseif J.IsValid(denyMoveToCreep)
    and GetUnitToUnitDistance(bot, denyMoveToCreep) > botAttackRange * 0.6
then
    bot:Action_MoveToUnit(denyMoveToCreep)
    return
end
```

**TRECHO SUBSTITUÍDO** — o avaliador submete intenção e o dispatcher central
executa uma única vencedora:

Adicionar junto aos `require` do arquivo:

```lua
local Arbiter = require(GetScriptDirectory().."/FunLib/action_arbiter")
```

Substituir o bloco de deny por:

```lua
local denyCreep, denyMoveToCreep = GetBestDenyCreep(nAllyCreeps)
if J.IsValid(denyCreep) then
    if GetUnitToUnitDistance(bot, denyCreep) > botAttackRange then
        Arbiter.Submit(bot, {
            source = "laning.deny-position",
            priority = 60,
            desire = bot:GetActiveModeDesire(),
            expiresAt = DotaTime() + 0.25,
            intent = { kind = "move", location = denyCreep:GetLocation() },
        })
    else
        Arbiter.Submit(bot, {
            source = "laning.deny",
            priority = 60,
            desire = bot:GetActiveModeDesire(),
            expiresAt = DotaTime() + 0.25,
            intent = { kind = "attack", target = denyCreep, once = true },
        })
    end
    return
elseif J.IsValid(denyMoveToCreep)
    and GetUnitToUnitDistance(bot, denyMoveToCreep) > botAttackRange * 0.6
then
    Arbiter.Submit(bot, {
        source = "laning.deny-position",
        priority = 60,
        desire = bot:GetActiveModeDesire(),
        expiresAt = DotaTime() + 0.25,
        intent = { kind = "move", location = denyMoveToCreep:GetLocation() },
    })
    return
end
```

O adaptador do modo não deve chamar `Arbiter.Execute` sozinho se o objetivo
for comparar Laning com Defend/Retreat/Push. `Resolve`/`Execute` precisa ser
invocado uma vez pelo dispatcher depois de coletar candidatos para aquele
tick. Para intenção de movimento, usar `kind = "move"` com `location`; para
ataque, validar o alvo novamente na execução. A prioridade `60` é apenas
exemplificativa: a tabela final deve ser definida e testada antes da migração.

### 5.5 Estado da primeira integração

`bots/FunLib/action_arbiter.lua` implementa contexto por tick,
validação/expiração de candidatos, desempate por prioridade semântica e desejo
do modo, despacho de ataque, movimento comum/em linha reta, limpeza explícita,
habilidades/itens sem alvo, por localização, entidade ou árvore, coleta de
runa/item e sequências enfileiradas de habilidades, ataques, ataque-movimento e
delay. Cada chamada do bridge envia um
candidato; a ponte compara sequencialmente com o despacho anterior do bot no
mesmo `DotaTime`, e prioridade/desejo iguais mantêm o primeiro despacho.
Sequências atômicas de fila (`queue_sequence`) e de inserção (`push_sequence`)
mantêm um bloqueio contra ações inferiores enquanto a fila, o cast ou a
canalização estiver ativa; uma ação mais urgente ainda pode preemptar.
Laning submete kill secure, deny, last hit, harass, neutros e reposicionamento.
Attack, tanto no modo genérico quanto no override especial, submete escape de
torre, ataque ao alvo, aproximação, reposicionamento, assistência e perseguição
em fog. Defend submete ataques, movimentos e attack-move com prioridade
defensiva; o TP de defesa usa a intent tipada `use_ability_on_location` após a
validação de `jmz.CanCastAbility`. Os candidatos expiram após `0.25s`, e alvos
são validados na seleção e novamente no despacho. Os usos imediatos genéricos
de itens (`sCastType ~= 'twice'`) e todos os usos ativos de habilidades em
árvores passam pela ponte. `sCastType == 'twice'` usa uma sequência que preserva
o primeiro uso imediato seguido pelo uso enfileirado.

Esta integração existe **somente para ações enviadas à ponte**. Não coleta
desejos de modos inativos, não altera o contrato `GetDesire` do runtime nem
substitui `CanNotUseAction`/`MustReactNow`; ações `Action_*` diretas ainda
podem substituir intents. `clear_actions` é preemptada pela mesma prioridade,
mas não ocupa o slot de ação subsequente; `stop=true` limpa o estado de
arbitragem do tick. Team Roam e compras/recuperação usam intents de baixa
prioridade e não iniciam deslocamentos durante Retreat ou desejo ativo `HIGH`.
Roam usa `stop=true` para a espera de cura do
Tinker e `stop=false` durante a carga do Spirit Breaker; Farm submete as
limpezas `stop=true` de `runMode` e do Blink do Anti-Mage em seu `Think` ativo.
Os combos Blink + Primal Roar/Flaming Lasso de Beastmaster/Batrider (nativos e
roubados por Rubick), Blink + Toss de Tiny e Blink + Overgrowth de Treant agora
submetem a sequência completa como uma intent, preservando ordem e delays.
Invoker envia Invoke + orbes por `push_sequence`, e casts/limpezas pelo
dispatcher, preservando a ordem original. Os helpers compartilhados de
Power Treads, Soul Ring e invisibilidade, a recuperação ociosa de Team Roam e
os casts enfileirados do Bane (nativo e roubado) também enviam suas filas ao
dispatcher.
Outros modos e ações sem intent correspondente ainda podem emitir comandos
diretamente; vários scripts de heróis ainda contêm chamadas de fila direta.
Portanto, isto ainda não arbitra os desejos de modo do runtime nem resolve
chamadas diretas fora da ponte.

## 6. Arquivos envolvidos e sequência de migração

| Arquivo | Alteração proposta |
|---|---|
| `bots/FunLib/action_arbiter.lua` (dispatcher de intents) | Valida e executa intents compatíveis; a ponte compara um candidato por chamada com o último despacho e suporta bloqueio persistente de sequências enfileiradas; sem coleta global de desejos de modo ou captura de ações diretas. |
| `typescript/bots/FunLib/action_arbiter.ts` (futuro) | Possível implementação tipada do coletor global, somente após validar ponto de integração e contrato de preempção. |
| `typescript/bots/FunLib/aba_push.ts` | Separar cálculo de intenção de `PushThink`; submeter movimento/ataque ao árbitro; remover ações diretas somente após adapter estar conectado. |
| `typescript/bots/FunLib/aba_defend.ts` | Ataques, movimentos, attack-move e TP de defesa passam pelo árbitro. Preservar urgências de Ancient/respondedor sobre push/farm. |
| `bots/mode_laning_generic.lua` | Fluxo padrão adaptado ao dispatcher-piloto; prioridades preservam kill secure, deny, last hit, harass, neutro e posicionamento. |
| `bots/FunLib/override_generic/mode_laning_generic.lua` | Corrigido para retornar o contrato de lane/desejo; ações usam o `Think` padrão e o mesmo dispatcher. |
| `bots/mode_attack_generic.lua` e `bots/FunLib/override_generic/mode_attack_generic.lua` | Despachar ataques e movimentos pelo árbitro, preservando seleção de alvos, gates e regras especiais; sem mudar cálculo de desejo. |
| `bots/mode_assemble_generic.lua` | Despachar o movimento até o local de encontro pelo árbitro, preservando o cálculo/expiração do desejo e os gates. |
| `bots/mode_secret_shop_generic.lua` | Despachar aproximação/reposicionamento até a loja pelo árbitro, preservando seleção da loja, desejo e gates. |
| `bots/mode_side_shop_generic.lua` | Despachar movimentos e ataques compatíveis no fluxo de Tormentor; preservar chat, ping, seleção e gates. |
| `bots/mode_roam_generic.lua` | Despachar as limpezas explícitas de fila do Tinker e Spirit Breaker, preservando respectivamente `stop=true` e `stop=false`. |
| `bots/mode_farm_generic.lua` | Registrar a limpeza de fila de `runMode` durante `GetDesire` e executá-la em `Think` apenas quando Farm for o modo ativo; despachar também a limpeza anterior ao Blink enfileirado do Anti-Mage. |
| `bots/mode_retreat_generic.lua` | Só calcula desejo; não implementa `Think()` nem chamadas `Action_*`. Não criar executor paralelo sem validar o contrato do runtime. |
| `bots/mode_push_tower_{top,mid,bot}_generic.lua` e `bots/mode_defend_tower_{top,mid,bot}_generic.lua` | Tornar wrappers adaptadores finos; garantir que desejos/intenção sejam coletados no ciclo correto. |
| `bots/FunLib/action_gates.lua` / `bots/FunLib/jmz_func.lua` | Separar “ocupado” de “fila pendente”; fornecer ao árbitro a política única de preempção. Manter aliases `J.*` enquanto houver consumidores antigos. |
| Ponto de integração do runtime de modos | Identificar e validar como todos os avaliadores são chamados e onde existe um dispatch único. Este hook não está presente nos arquivos auditados; não deve ser inventado sem validar o carregador do Dota. |

### Ordem segura

1. Instrumentar origem, prioridade, fila e ação escolhida por bot; registrar
   motivo de bloqueio dos gates.
2. Extrair avaliadores puros e cobrir coleta/ordenação com testes, sem alterar
   ainda a emissão real de ações.
3. O dispatcher por modo ativo foi introduzido em Laning e migrado
   progressivamente para outros modos. Validar o comportamento no jogo sem
   alegar arbitragem global.
4. Laning, Attack, Defend, Push, Farm, Team Roam, Roam solo, Outpost, Ward,
   Assemble, Secret Shop, compras/recuperação de itens e ações compatíveis de
   Side Shop usam a ponte para ações compatíveis. Ela compara sequencialmente
   comandos enviados no mesmo `DotaTime`; não coleta desejos dos modos antes
   da escolha do runtime nem intercepta ações diretas. Rune também usa intents
   para movimento/ataque/Blink e coleta de runa. Retreat não tem ações
   explícitas no Lua auditado. Casts, inventário e algumas filas de heróis
   ainda não passam pelo árbitro.
5. Executar `npm run build` para alterações TypeScript e `luac5.1 -p` nos Lua
   alterados/gerados; testar freeze de fila, defesa do Ancient, cast/canalização,
   TP, last hit/deny e preempção de retreat.

Não remova `CanNotUseAction` nem chamadas `Action_*` em lote: até o dispatcher
estar integrado e validado, isso pode criar ticks sem ação ou cancelar
canalizações, itens e movimentos válidos.
