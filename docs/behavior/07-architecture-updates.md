# Atualizações de Arquitetura e Comportamento (Auditoria)

Este documento registra as refatorações e correções estruturais implementadas no fork para melhorar a estabilidade e a inteligência dos bots.

## 1. Refatorações Estruturais
- **Desacoplamento Push/Defend:** A lógica de quem deve defender a base foi isolada no `responder_policy.ts`. Tanto `aba_push.ts` quanto `aba_defend.ts` importam desse módulo neutro, quebrando a dependência circular.
- **Cache Unificado:** Todos os caches locais de Push e Defend foram movidos para `global_cache.ts`. O estado do jogo (networth, torres, localizações) é calculado uma vez por tick e compartilhado.
- **Desmembramento do jmz_func.lua:** O arquivo deixou de ser um "God Object". As lógicas de "Action Gates" (pode agir?) e "Hero Init" foram movidas para `action_gates.lua` e `hero_init.lua`. O `jmz_func.lua` agora apenas agrega e expõe as funções.
- **Dispatch único no Laning:** O override de heróis especiais fornece desejo e lane ao modo padrão; não executa um `Think` próprio. O modo ordena seus candidatos localmente e envia o vencedor pela ponte; ela aceita ou rejeita esse despacho comparando-o com a última ação registrada para o bot.
- **Dispatch no Attack:** Os modos de Attack genérico e de heróis especiais enviam seus movimentos/ataques selecionados pela ponte compartilhada. Os gates e as regras de escolha permanecem; casts e ações diretas ainda não são candidatos da ponte.
- **Dispatch em Defend:** Movimentos, ataques, `Action_AttackMove` e TP para localização de `DefendThink` passam pelo árbitro. O TP continua validado por `jmz.CanCastAbility`; o compromisso de lane dura enquanto a ameaça local continuar ativa, mesmo se outra lane passar a ter maior score, e `DefendThink` usa a lane comprometida durante esse período. Outros casts continuam diretos.
- **Dispatch em Push:** Ataques e movimentos de `PushThink` agora usam a ponte TypeScript compartilhada com Defend. `GetPushDesire` deixou de emitir o ataque ao Ancient durante a avaliação do desejo; a intenção equivalente é executada somente pelo `Think` do Push ativo. Isso continua sendo dispatch por modo, não arbitragem global.
- **Dispatch em Farm:** Ataques, movimentos e as limpezas explícitas de fila de `runMode` e antes do Blink enfileirado do Anti-Mage usam a ponte. O pedido de `runMode` é registrado durante `GetDesire` e executado apenas pelo `Think` ativo; a configuração do atributo e o cast enfileirado de Blink permanecem diretos.
- **Dispatch em combos roubados de Rubick:** As limpezas `stop=false` e os combos Blink + Primal Roar de Beastmaster e Blink + Flaming Lasso de Batrider passam pela ponte como uma intent de sequência. A ordem, os delays e os casts opcionais de BKB/Firefly são preservados; nenhuma etapa é enfileirada se a sequência perder a arbitragem.
- **Dispatch dos combos nativos Batrider/Beastmaster:** Os scripts `BotLib/hero_batrider.lua` e `BotLib/hero_beastmaster.lua` enviam cada combo Blink + ultimate como uma intent atômica após a limpeza `stop=false`. BKB/Firefly opcionais, Blink, delays e ultimate mantêm a ordem original.
- **Dispatch em Tiny:** O combo Blink + delay de `0.1 s` + Toss é uma intent de sequência após a limpeza `stop=false`; passos não são enfileirados se a sequência perder a arbitragem.
- **Dispatch em Treant:** O combo Blink + delay de `0.1 s` + Overgrowth é uma intent de sequência após a limpeza `stop=false`; passos não são enfileirados se a sequência perder a arbitragem.
- **Dispatch em Invoker:** Invocações de Invoke + três orbes usam uma sequência `push_sequence`; casts preparados, ajustes de orbes, ataques de assédio e limpezas explícitas de fila passam pelo dispatcher. A ordem de `ActionPush_UseAbility`/`ActionQueue_*` e o uso de `stop=false` são preservados.
- **Dispatch das filas compartilhadas em `jmz_func.lua` e Bane:** Power Treads, Soul Ring, itens de invisibilidade e casts unit-target/location do Bane (nativo e roubado) são submetidos como sequências atômicas; `J.SetQueuePtToINT` mantém a limpeza preparatória `stop=false`. O ataque-movimento da recuperação ociosa também passa pela ponte.
- **Dispatch das filas em modos/utilitários genéricos:** Ataques enfileirados do Roam, Blink enfileirado do Anti-Mage no Farm, casts default de habilidades roubadas pelo Rubick e itens `sCastType == 'twice'` passam pelo dispatcher como sequências, preservando a ordem e o passo imediato nos itens duplos.
- **Dispatch das habilidades roubadas específicas:** Os casts enfileirados dos módulos de Anti-Mage, Bounty Hunter e Chaos Knight do Rubick agora usam o dispatcher; Shuriken Toss usa o alvo calculado pelo avaliador.
- **Preempção sequencial de ações:** Cada chamada do bridge cria um contexto com um único candidato. `CanDispatch` compara esse candidato com o último despacho registrado para o bot, por prioridade e depois por desejo; não reúne vários candidatos antes de executá-los. Limpezas de fila continuam preparatórias e não ocupam o slot da ação seguinte. Uma sequência enfileirada é um único despacho e bloqueia ações inferiores enquanto houver fila/cast/canalização; prioridade maior ou, em empate, desejo maior pode preemptá-la.
- **Escopo do `ActionArbiter`:** O nome se refere à camada de comandos: o árbitro serve como gate de preempção sequencial compartilhado entre módulos que chamam a ponte, não como um coletor simultâneo de intents nem como seletor de modos. Ele foi criado para reduzir sobrescritas entre sistemas independentes e permitir migração gradual sem substituir o seletor da engine. Só participam comandos explicitamente enviados pela ponte; `GetDesire` continua sob controle do runtime.
- **Dispatch da recuperação de fila travada:** `ActionGates.HasQueuedAction` rastreia posição (avanço de mais de 60 unidades), tipo de ação e tamanho da fila. Só considera limpeza `stop=true` depois de mais de 1 s sem progresso e para movimento ou ataque com alvo inválido; cast, canalização e ações estacionárias como ataque a alvo vivo/delay não são limpos por imobilidade isolada. Se o dispatch falhar, a fila continua bloqueando a ação.
- **Dispatch em Team Roam:** Ataques, evasão, ataque a unidades especiais e coleta de itens usam a ponte. A coleta ocorre como fallback, só quando o desejo ativo está abaixo de `HIGH`, e não substitui combate/posicionamento. A flag para atacar unidades especiais é renovada em cada `GetDesire`. A recuperação ociosa só é executada no `Think` ativo, com fallback `LOW` quando necessário. Casts continuam diretos; isso não arbitra desejos entre modos.
- **Dispatch de compras e recuperação de itens:** Movimentos para Secret Shop e recuperação de itens do herói e do urso do Lone Druid passam pela ponte com prioridade baixa; são suspensos durante Retreat ou quando o desejo do modo ativo é `HIGH` ou maior. O courier mantém suas próprias ordens; nenhum comando do courier participa da arbitragem do herói.
- **Dispatch em Roam solo:** Movimentos, ataques, `Action_AttackMove`, uso do Twin Gate, retaliação após dano de torre e as limpezas explícitas de fila de Tinker/Spirit Breaker usam a ponte. Os valores de `stop` são preservados. A avaliação de desejo apenas registra temporariamente o alvo da retaliação; o `Think()` ativo o consome depois dos gates. O primeiro dispatch válido no `Think()` impede que rotinas posteriores sobrescrevam a ação no mesmo tick. Outros casts e ações enfileiradas permanecem fora desta migração. Não há arbitragem global entre modos.
- **Intents de habilidade e itens:** O árbitro suporta habilidades/itens sem alvo, em localização, em entidade ou em árvore, coleta de runa e coleta de item. Os usos genéricos imediatos de itens que não exigem sequência (`sCastType ~= 'twice'`) e todos os usos ativos de habilidade em árvore passam pela ponte; TP de resposta à ameaça de base, Twin Gate e recuperações de item também usam intents. A seleção de modo continua com o runtime.
- **Dispatch em Outpost:** Aproximação, captura e ataque de `mode_outpost_generic.lua` usam a ponte compartilhada; o gate, a seleção do posto e a escolha entre habilidade de captura e ataque permanecem inalterados.
- **Dispatch em Ward:** Aproximação, plantio de Observer/Sentry e alternância de `item_ward_dispenser` usam intents existentes do árbitro. Seleção de spots, segurança de localização, gates e timestamps de plantio permanecem no modo.
- **Dispatch em Rune:** Movimento por localização e em linha reta, ataques, Bottle sem alvo, coleta de runa, Blink e limpeza da fila sem parar a ação atual (`stop=false`) usam intents do árbitro.
- **Dispatch em Assemble:** O deslocamento até o local de ping normal usa a ponte do árbitro; seleção/expiração do destino e gates permanecem inalterados.
- **Dispatch em Secret Shop:** Aproximação e reposicionamento perto da loja usam a ponte; seleção da loja, desejo e gates permanecem inalterados.
- **Dispatch em Side Shop:** Movimentos (inclusive em linha reta) e ataques suportados no fluxo de Tormentor usam a ponte. Chat e ping permanecem diretos; seleção, coordenação e gates não mudam.
- **Auditoria de Retreat:** `mode_retreat_generic.lua` só expõe cálculo de desejo; não implementa `Think()` nem chamadas `Action_*`. Não há ação explícita para migrar sem criar um executor paralelo ao comportamento do runtime.

## 2. Comportamentos e Regras de Negócio Adicionadas
- **Defesa do Ancient:** `aba_defend.ts` agora força a âncora (ponto de encontro) no Ancient se ele estiver sob ataque, ignorando a lane.
- **Kill Securement:** A função `J.ShouldChaseForKill` (em `jmz_func.lua`) é chamada no início do `Think()` dos modos para garantir que o bot não desista de alvos com menos de 25% de HP se tiver vantagem.
- **Recuos de Emergência:** O `mode_retreat_generic.lua` agora força recuo absoluto se o HP estiver < 40% e em desvantagem numérica, ou se o bot estiver sob o efeito da ultimate do Dark Seer (Wall of Replica).
- **Ganks e Surpresa:** O `mode_roam_generic.lua` agora dá um bônus de desejo para ganks quando o bot está em Fog of War ou invisível. Além disso, as builds de iniciadores (como Axe) foram corrigidas para incluir Blink Dagger.
- **Watcher (npc_dota_lantern):** Devido a um bug da Valve (patch 7.42), os bots travavam tentando interagir. Criamos a função `J.GetSafeNeutralCreeps` que filtra essa unidade da lista de neutros nativos. Ela é usada no `mode_laning_generic.lua`, `override_generic/mode_laning_generic.lua` e `mode_farm_generic.lua`.
- **Coordenação no Push:** `aba_push.ts` agora exige pelo menos 2 aliados por perto (raio de 1500) para o bot continuar pushando, evitando que ele se disperse e morra sozinho.
- **Defesa contra Creeps:** `ShouldDefend` no `aba_defend.ts` agora força a defesa imediata se houver 3+ creeps atacando uma torre, ou 1+ creep no Ancient.
- **TP Incoerente:** `aba_defend.ts` agora bloqueia o TP de botas/Tinker se o bot já estiver engajado em combate na lane atual.

## 3. Regras Críticas de Workflow (Build e Deploy)
1. Alterações em TypeScript exigem `npm run build` e validação com `grep -E "error TS" /tmp/build.log`.
2. Alterações em Lua exigem validação de sintaxe (`luac5.1 -p <arquivo>.lua`).
3. O script de deploy local é o `~/Workspace/scripts/update-oha.sh`.
4. Sempre avisar se a alteração exige reiniciar o Dota 2 (🔴) ou se basta usar `script_reload` (🟢).

## 4. Pendências e conflitos potenciais

Os pontos abaixo são verificáveis no código; não significam, por si só, que
cada cenário foi reproduzido em partida. A ordem prioriza riscos de comandos
concorrentes ou de interrupção de ações válidas.

1. **Ação durante `GetDesire` — corrigida nesta etapa.** `J.CheckBotIdleState()`
   agora só detecta e registra uma recuperação pendente. Team Roam recebe desejo
   `LOW` apenas quando seu desejo normal é menor que esse valor; a limpeza e o
   reposicionamento só ocorrem no `Think()` ativo, depois do gate e se
   `MustReactNow` não indicar urgência. Isso evita que o watchdog emita comandos
   enquanto o runtime ainda está avaliando modos. Ainda não é arbitragem global,
   e o fallback e a recuperação precisam de validação em partida.
2. **Sem arbitragem global dos desejos de modo.** O runtime continua escolhendo
   Laning, Defend, Push, Farm, Roam e outros. O `ActionArbiter` não substitui
   essa seleção e o bridge não coleta candidatos simultaneamente: cada chamada
   compara um comando com o último despacho registrado. O código do fork não
   expõe um ponto central que reúna os desejos de todos os modos antes da
   escolha; duplicar essa avaliação criaria um segundo seletor concorrente.
3. **Recuperação após 1 s — filtro de progresso adicionado; validação pendente.**
   `HasQueuedAction` agora reinicia o relógio se a posição avançar mais de 60
   unidades, se o tipo de ação mudar ou se o tamanho da fila mudar; não limpa
   ataques com alvo vivo nem ações estacionárias
   não classificadas como movimento. Uma ordem de movimento válida porém parada
   por mais de 1 s ainda pode ser confundida com travamento; o limite de 1 s foi
   mantido conforme solicitado e precisa de validação em partida.
4. **Sequências de heróis ainda não migradas por completo.** Batrider,
   Beastmaster, as variantes roubadas de Rubick, Tiny, Treant e Invoker enviam
   suas sequências conhecidas como intents atômicas. Os helpers de fila em
   `jmz_func.lua`, a recuperação ociosa, os casts do Bane nativo/roubado,
   ataques de Roam, Blink de Farm e os caminhos genéricos de Rubick/itens agora
   usam o dispatcher; outros scripts de heróis ainda têm chamadas
   `ActionQueue_*` diretas. A migração precisa preservar `stop`, delays e
   ordem. `mode_retreat_generic_wip.lua` também tem chamadas diretas, mas não
   é um modo genérico ativo.
5. **Intents ainda incompletas.** Além de limpeza, movimento, ataque,
   habilidade/item direcionado e coleta, o dispatcher agora aceita sequências
   de uso de habilidade, ataque e delay. Ações especiais de inventário,
   chat/ping do Side Shop e comandos diretos que ainda não foram migrados
   continuam fora da arbitragem e podem substituir intents da ponte.
6. **Retreat não tem executor próprio neste fork.** `mode_retreat_generic.lua`
   calcula desejo, mas não define `Think()` nem emite `Action_*`; o recuo
   explícito depende do comportamento padrão do runtime.
7. **Validação em partida pendente.** Build, sintaxe Lua e smoke tests isolados
   não confirmam comportamento real de TP, captura, coordenação entre modos,
   recuperação de fila nem se sequências válidas são interrompidas.

O diagnóstico de gates e dispatch permanece desligado por padrão. Quando
`ActionDiagnosticsEnabled` é ativado, registra motivo do bloqueio, origem,
intent, prioridade, desejo e resultado, com limitação por bot e motivo/origem;
isso auxilia a investigação, mas não resolve os conflitos acima.
