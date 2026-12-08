# Guia de estudo para defesa

## Fluxo geral

`main.js` cria o jogo Phaser 4.1.0 e registra `MenuScene`, `LevelScene` e `ResultScene`.

- `MenuScene`: apresenta objetivo, controlos e botão JOGAR.
- `LevelScene`: cria o nível atual, o jogador, plataformas, núcleos, saída e agentes.
- `ResultScene`: apresenta vitória ou derrota e permite recomeçar.

## Estrutura principal

- `Player`: movimento, salto, vidas e invulnerabilidade temporária.
- `SecurityAgent`: contém e atualiza a FSM e consulta Utility AI.
- `StateMachine`: guarda o estado atual e troca de estado de forma controlada.
- `UtilityDecisionSystem`: calcula perseguir, proteger núcleo e investigar sinalizador.
- `EnergyCore`: objeto recolhível.
- `DistractionBeacon`: representa o sinalizador ativo e o seu tempo.
- `LevelManager`: guarda os dados dos níveis 1 e 2.

## Cenário visual

O cenário reforça o tema de agentes inteligentes através de duas áreas da instalação NEXUS:

- **Nível 1 — Manutenção:** bastidores de servidores, condutas e caixas técnicas.
- **Nível 2 — Núcleo Central:** anéis de sensores e nós ligados em rede, como uma representação visual das entradas que influenciam as decisões dos agentes.

O fundo é desenhado com Phaser Graphics por trás das plataformas. É decorativo: não tem colisões e não altera as rotas, a física nem a Utility AI. As linhas e luzes usam pouco contraste para manter o jogador, os núcleos e os agentes fáceis de ver.

A saída começa em cinzento escuro. Ao recolher o terceiro núcleo, passa para dourado e turquesa e recebe um halo pulsante; a mensagem de objetivo também muda para dourado. A alteração é apenas visual: o desbloqueio continua a depender do contador de três núcleos.

A câmara acompanha o jogador horizontalmente com suavidade. `worldWidth` em `LevelManager` define o tamanho de cada área; os limites da física e da câmara usam esse valor. O HUD tem `scrollFactor(0)`, por isso continua fixo enquanto o cenário se desloca.

## FSM

Os estados são `PATROL`, `DETECT`, `CHASE`, `INVESTIGATE` e `RETURN`.

As transições usam distância ao jogador, visibilidade, tempo visível/perdido e chegada a pontos de rota.
`DETECT` exige visibilidade continuada antes de passar a `CHASE`, evitando troca instável.
Perder o jogador leva a `INVESTIGATE` e depois a `RETURN`.
O campo de visão usa o alcance configurado e o ângulo configurado em `GAME_SETTINGS.detectionAngle`.

## Utility AI

Para cada ação existe uma pontuação:

- Perseguir: `0.45 * distânciaInversa + 0.35 * visibilidade`
- Proteger núcleo: `0.30 * proximidadeNormalizadaAoNúcleo`
- Investigar sinalizador: `1.00 * proximidadeNormalizadaAoSinalizador`

A distância é normalizada entre 0 e 1. A ação com maior pontuação é selecionada.
Se o sinalizador tiver mais utilidade, o agente muda para `INVESTIGATE` mesmo durante uma perseguição.

## Diferença entre FSM e Utility AI

A FSM decide o estado tático atual. A Utility AI decide qual objetivo é mais importante naquele instante.
A FSM dá estabilidade ao comportamento; Utility AI permite escolhas diferentes segundo o ambiente.

## Colisões e vida

Arcade Physics aplica gravidade ao jogador, plataformas estáticas e limite do mundo.
Colidir com agente reduz uma vida e ativa invulnerabilidade curta.
Com vidas a zero, abre-se `ResultScene`.

## Sinalizador

Tecla E cria um ponto temporário onde o jogador está.
O nível permite dois usos. Expira ao fim de `beaconDuration`.
O agente calcula utilidade com o sinalizador ativo e pode investigar.

## Alterar parâmetros

Os valores principais estão em `src/config/GameConstants.js`.
Os dados das plataformas, núcleos e patrulhas estão em `src/config/LevelManager.js`.

## Perguntas prováveis

**Como recolhes os núcleos?**  
O overlap do jogador com `EnergyCore` desativa o núcleo e aumenta pontuação.

**Quando abre a saída?**  
Depois de o contador chegar a três.

**Porque é que o jogo não gera níveis impossíveis?**  
Os núcleos usam slots seguros predefinidos e as patrulhas usam rotas também predefinidas.

**Como o nível 2 é mais difícil?**  
Tem dois agentes, plataformas mais complexas e mais deslocação vertical. A patrulha inferior e a patrulha intermédia mantêm pressões em zonas diferentes.

**Como reiniciar?**  
Menu ou ecrã final reiniciam os valores de nível, pontuação e vidas.

## Roteiro de validação manual da partida

Use este roteiro para repetir a demonstração. O estudante confirmou a conclusão de uma partida completa no browser; os testes automatizados cobrem a FSM e a Utility AI, sem substituir a validação manual das mecânicas.

1. No menu, inicia o jogo com **JOGAR** ou Enter. Confirma nível 1, três vidas e `NÚCLEOS 0/3`.
2. Tenta alcançar a saída sem recolher os núcleos. Resultado esperado: a porta continua bloqueada e aparece uma mensagem de bloqueio.
3. Recolhe os três núcleos. Confirma que o contador chega a `3/3` e que a porta muda para o estado aberto.
4. Alcança a porta. Resultado esperado: progressão para o nível 2, com o jogador no ponto inicial, três novos núcleos e agentes adicionais.
5. Repete a recolha e alcança a saída do segundo nível. Resultado esperado: ecrã de vitória com pontuação final.
6. Reinicia pelo ecrã final. Confirma nível 1, pontuação reiniciada e três vidas.
7. Deixa um agente tocar no jogador. Confirma perda de uma vida e um breve período de invulnerabilidade. Repete até zero para confirmar o ecrã de derrota e testa o reinício também nesse caminho.
8. Durante uma perseguição, usa **E**. Observa o sinalizador, o contador de usos e o estado do agente; quando a utilidade de investigar for maior, o agente deverá passar a `INVESTIGATE` e deslocar-se para o sinal.

Controlos no computador: setas ou **A/D** para mover, Espaço ou **W** para saltar, **E** para o sinalizador; também existem botões no ecrã. No telemóvel, roda o ecrã para horizontal e usa os botões nas extremidades inferiores: esquerda/direita, saltar e sinalizador. O tamanho e o afastamento dos botões ajustam-se ao tamanho visível do canvas para manterem uma área de toque confortável, inclusive quando a janela é redimensionada. A dica dos botões desaparece ao fim de cinco segundos. As mensagens do estado dos agentes aparecem apenas quando o estado muda e desaparecem ao fim de cerca de dois segundos.

## Observações da validação no browser - 5 de dezembro

- O menu e o nível 1 abriram no browser do VS Code em `http://127.0.0.1:5174/` porque a porta 5173 já estava ocupada.
- Durante a perseguição, o sinalizador consumiu uma utilização e o agente passou de `CHASE` para `INVESTIGATE`; o efeito visual apareceu junto do jogador.
- Foi possível atingir o ecrã de derrota e usar `JOGAR NOVAMENTE`; a nova partida mostrou três vidas, zero pontos e zero núcleos.
- À data dessa sessão, ainda estavam pendentes a recolha dos três núcleos, a saída, a mudança para o nível 2 e a vitória. A validação posterior foi confirmada pelo estudante em 6 de dezembro, conforme o diário.

## Validação posterior da partida

- O estudante confirmou que concluiu uma partida completa no browser, incluindo a progressão entre os dois níveis e a vitória.
- A derrota e o reinício tinham sido observados anteriormente; o sinalizador foi observado a levar um agente de `CHASE` para `INVESTIGATE`.
- A nova câmara horizontal foi verificada no browser em 7 de dezembro; a rolagem acompanha o jogador e o HUD fica fixo.
- Os controlos tácteis foram acrescentados em 8 de dezembro e devem ser experimentados num telemóvel em orientação horizontal antes da demonstração.

## Entrega final segundo o enunciado

Além do jogo e do repositório, preparar um relatório de até seis páginas (capa, referências e diário não contam para esse limite), anexar o diário e criar um vídeo demonstrativo/promocional de cerca de 20 segundos. O relatório deve explicar as funcionalidades, os dois conceitos técnicos, a contribuição humana e da IA, um problema técnico real e respetiva solução, e melhorias futuras. O estudante deve conseguir explicar e alterar o código na defesa.

## Acessibilidade dos saltos no nível 2

O impulso vertical do jogador é 430 e a gravidade Arcade é 900. A altura máxima idealizada de um salto é aproximadamente `v²/(2g) = 430²/(2×900) ≈ 103` unidades. Uma plataforma mais de 103 unidades acima da superfície de partida não pode ser alcançada por um salto simples. No nível 2, os desníveis de 110–124 unidades excediam esse limite. As alturas dos degraus foram ajustadas para cerca de 80–84 unidades e os núcleos foram reposicionados sobre as plataformas correspondentes; a conclusão da partida completa foi posteriormente confirmada pelo estudante.


## Como o agente reage ao sinalizador

A Utility AI compara a pontuação de investigar o sinal com as de perseguir e proteger um núcleo. Quando investigar vence, a FSM passa a `INVESTIGATE` e mantém esse objetivo enquanto o sinal está ativo, mesmo que o agente volte a ver o jogador. O agente dirige-se ao ponto fixo onde o sinal foi ativado, espera brevemente nesse local e depois regressa à rota. Se o sinal expirar antes da chegada, retoma a perseguição quando vê o jogador ou regressa à patrulha. Um sinal que já foi investigado não reinicia a mesma atração continuamente.
