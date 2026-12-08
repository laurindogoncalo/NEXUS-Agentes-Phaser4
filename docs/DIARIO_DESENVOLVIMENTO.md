# Diário de Desenvolvimento

Este diário contém apenas atividades realizadas nesta sessão.

## 23 de novembro de 2026

- Consultado o estado Git e confirmado que o repositório já estava na branch `main`, sem alterações pendentes.
- Confirmado o remote `origin` como `https://github.com/laurindogoncalo/NEXUS-Agentes-Phaser4.git`.
- Inspecionados o `README.md`, o relatório inicial e os dois protótipos PBF em `docs/PBF`.
- O relatório aprovado foi lido integralmente; a proposta mantém dois níveis, três núcleos por nível, vidas, saída bloqueada, FSM e Utility AI.
- Instalados Node.js/npm, Phaser 4.1.0 e Vite.
- Criadas as Scenes `MenuScene`, `LevelScene` e `ResultScene`.
- Criadas as classes `Player`, `SecurityAgent`, `EnergyCore`, `DistractionBeacon`, `StateMachine`, `UtilityDecisionSystem` e `LevelManager`.
- Implementados movimento, salto, colisões Arcade, HUD, núcleos, saída, vidas, dois níveis e progressão.
- Implementados estados FSM, utilidade ponderada e sinalizador temporário.
- Criados placeholders visuais locais por Phaser Graphics, sem recursos externos nem links não verificados.
- Utilizada a IA Copilot como apoio à geração modular de código, à inspeção da API local do Phaser 4.1.0 e à verificação por build/browser.
- Decisão confirmada comigo: manter o relatório aprovado como fonte de verdade e não alterar o género ou as mecânicas propostas.

## 23 de novembro de 2026 - correções da primeira versão

- Auditadas as classes implementadas e reproduzida a abertura do jogo no browser.
- Corrigida a visibilidade dos agentes: passou a considerar distância, direção do agente e semiplano de visão configurado em `GAME_SETTINGS.detectionAngle`.
- Adicionado temporizador real ao estado `DETECT` antes da transição para `CHASE`.
- Adicionadas animações placeholder distintas para patrulha, alerta e perseguição.
- Reforçada a integração visual de estados durante a detecção e perseguição.
- Adicionados testes unitários para Utility AI e `StateMachine` usando o executor padrão do Node.js.
- Acrescentado teste de prioridade do sinalizador e teste de proteção de núcleo próximo.

## 5 de dezembro de 2026 - retoma e validação técnica

- Retomado o trabalho a partir do commit `8249b81` (`Improve autonomous agents AI and add tests`), na branch `main`, sincronizada com `origin/main`.
- Confirmado que o diretório de trabalho estava limpo; não havia alterações locais por preservar.
- Consultados o relatório inicial, o README, o guia de defesa e o diário. Mantido o âmbito aprovado: jogo de plataformas 2D, dois níveis, três núcleos por nível, saída bloqueada, vidas e agentes autónomos com FSM e Utility AI.
- Executado `npm test`: os cinco testes da máquina de estados e do sistema de decisão passaram.
- Executado `npm run build`: compilação de produção concluída. O Vite assinalou que o bundle JavaScript ultrapassa 500 kB; não impediu a compilação.
- Tentada a abertura no browser integrado através do servidor local; o browser não conseguiu ligar-se ao servidor. A partida completa não foi validada nesta sessão.
- Próxima validação manual: recolher três núcleos e testar a saída antes/depois da recolha, completar os dois níveis, observar perda e reinício, e usar o sinalizador durante perseguição. Confirmar também vidas, vitória/derrota e estados da FSM no HUD.

## 5 de dezembro de 2026 - enunciado e teste manual inicial

- Lido o enunciado final da UC Sistemas Multimédia (2026/2027) e comparado com a proposta aprovada. Mantido o tema de agentes inteligentes e tomada de decisão e a ideia central do NEXUS.
- Confirmados no enunciado os itens da entrega final: jogo, repositório, relatório curto (máximo de seis páginas, sem contar capa, referências e diário), diário anexo e vídeo demonstrativo/promocional de aproximadamente 20 segundos. O prazo indicado é 8 de dezembro de 2026; a defesa está indicada para 9 de dezembro.
- Aberto o jogo no browser integrado do VS Code em `http://127.0.0.1:5174/`; a porta `5173` estava ocupada e o Vite escolheu `5174`.
- Iniciada uma partida e confirmada a apresentação do nível 1, HUD e controlos.
- Testado o sinalizador durante uma perseguição: o contador passou de dois usos para um e o agente mudou de `CHASE` para `INVESTIGATE`, dirigindo-se ao sinal temporário.
- Atingido o ecrã de derrota e confirmado que o botão `JOGAR NOVAMENTE` inicia uma nova partida com três vidas e pontuação/núcleos reiniciados.
- A partida completa ainda não foi concluída: faltam confirmar a recolha dos três núcleos, o bloqueio/desbloqueio da saída, a progressão para o nível 2 e a vitória final. Não foram alterados ficheiros de código nesta sessão.
- Registada a utilização do ChatGPT/Codex como apoio à leitura do enunciado, explicação e validação funcional; o estudante deve rever e justificar pessoalmente cada comportamento demonstrado.

## 6 de dezembro de 2026 - acessibilidade dos saltos no nível 2

- Recebido e reproduzido o relato de que um degrau no nível 2 parecia inalcançável durante o salto.
- Comparados os dados do nível com a física do jogador: com impulso de salto 430 e gravidade 900, a altura máxima teórica é cerca de 103 unidades (`430² / (2 × 900)`). Alguns desníveis verticais existentes eram de 110 a 124 unidades.
- Baixadas as plataformas de subida do nível 2 para limitar os degraus da rota a aproximadamente 80–84 unidades, mantendo um troço descendente. Reposicionados os núcleos que ficam sobre plataformas deslocadas.
- Mantidos a estrutura de dois níveis, os três núcleos por nível, a saída e a lógica dos agentes.
- A correção precisa ainda de confirmação manual no browser, saltando a rota completa do nível 2.

## 6 de dezembro de 2026 - equilíbrio do número de agentes

- Após jogar o nível 2, foi reportado que três agentes tornavam a progressão demasiado difícil, mesmo depois de corrigida a altura das plataformas.
- Mantidos dois níveis, conforme a proposta aprovada; não foi acrescentado um terceiro nível nesta fase.
- Reduzido o nível 2 de três para dois agentes: foi removida uma patrulha inferior e mantidas uma patrulha no chão e uma patrulha intermédia.
- Atualizados README e guia de defesa para refletirem a nova configuração.
- Falta confirmar no browser que a dificuldade ficou equilibrada sem impedir a demonstração da FSM, da Utility AI e do sinalizador.


## 6 de dezembro de 2026 - prioridade consistente do sinalizador

- Analisado o relato: o agente chegava ao sinalizador, voltava a perseguir o jogador quando o via e, noutro estado, podia não avaliar um novo sinal.
- Corrigida a prioridade da Utility AI para PATROL, DETECT, CHASE, INVESTIGATE e RETURN: quando investigar vence, o agente mantém esse objetivo enquanto o sinal estiver ativo, mesmo vendo o jogador.
- Ao chegar ao sinal, o agente permanece brevemente no local; um sinal já investigado deixa de o atrair repetidamente. Quando o sinal expira, o agente retoma a perseguição ou a rota.
- Acrescentados testes unitários para a prioridade e a persistência do objetivo do sinalizador.
- A confirmação visual final ainda deve ser feita no browser.

## 6 de dezembro de 2026 - identidade visual dos personagens

- O estudante confirmou que já concluiu a validação da partida completa no browser e propôs avançar para o aspeto visual.
- Substituídos os retângulos do jogador e dos agentes por personagens robóticos desenhados com Phaser Graphics: visor, antena, painel de energia, braços e botas.
- Criadas poses para repouso, corrida, salto, patrulha, alerta e perseguição; os agentes mantêm cores diferentes conforme o estado da IA.
- Preservadas as dimensões das texturas, as caixas de colisão, a física e a lógica de jogo. Plataformas, núcleos e saída não foram alterados.
- Atualizados o fundo exterior e a apresentação pixelada do canvas; registada a origem dos recursos em `ASSET_CREDITS.md`.

## 6 de dezembro de 2026 - cenários temáticos para os níveis

- Criada uma ambientação própria para a instalação NEXUS, inspirada no estilo pixel art partilhado como referência, sem copiar personagens ou cenários dessa imagem.
- O nível 1 recebeu bastidores de servidores, condutas e painéis de manutenção; o nível 2 recebeu um núcleo central com anéis e nós de sensores ligados em rede.
- Os elementos foram desenhados com Phaser Graphics em camada de fundo e não têm colisões. A lógica da partida, as plataformas e as rotas dos agentes foram preservadas.
- Atualizado o guia de defesa para explicar como o cenário comunica o tema de agentes inteligentes e tomada de decisão.

## 6 de dezembro de 2026 - destaque visual da saída

- A pedido do estudante, a saída desbloqueada passou a usar moldura dourada, portal turquesa e halo pulsante para se distinguir do cenário azul.
- A mensagem apresentada ao recolher o terceiro núcleo também muda para dourado e fundo escuro.
- A porta fechada, a condição dos três núcleos e a respetiva colisão mantêm o comportamento original.

## 7 de dezembro de 2026 - câmara com seguimento horizontal

- A pedido do estudante, acrescentado deslocamento suave da câmara para acompanhar o jogador nos dois níveis.
- A largura do mundo passou a ser definida por nível (1600 no nível 1 e 1800 no nível 2), e o chão acompanha toda a área.
- Os limites da física e da câmara usam a largura configurada; elementos do HUD mantêm-se fixos com `scrollFactor(0)`.
- A alteração não mexe na velocidade do jogador, nos saltos, nos núcleos, nas portas nem nas decisões da IA.

## 8 de dezembro de 2026 - controlos tácteis e preparação da entrega

- A pedido do estudante, acrescentados controlos tácteis para esquerda, direita, salto e sinalizador; o teclado continua disponível no computador.
- A versão móvel usa orientação horizontal, com indicação para rodar o dispositivo quando está em retrato; três pontos de toque permitem mover e saltar ao mesmo tempo.
- Acrescentados comentários em português na FSM, na Utility AI e na integração da decisão do sinalizador para facilitar a defesa do código.
- Corrigidas no guia as notas antigas que marcavam a validação completa como pendente; a validação completa foi confirmada pelo estudante em 6 de dezembro.
- Codex usado como apoio à implementação dos controlos, à explicação da lógica e à atualização da documentação. O estudante decidiu manter os dois níveis, as mecânicas e a dificuldade já ajustada; os botões tácteis são uma melhoria de acesso para dispositivos móveis.
- Após observação do estudante, os botões tácteis foram reduzidos para tapar menos o cenário; a dica para os usar permanece cinco segundos e desaparece suavemente.
- As mensagens de estado dos agentes deixaram de se repetir a cada ciclo: aparecem quando o estado muda e desaparecem automaticamente após cerca de dois segundos.
- A pedido do estudante, os mesmos botões compactos passaram também a aparecer no computador, para a apresentação coincidir com a versão estreita do browser; os controlos de teclado foram mantidos.

## 8 de dezembro de 2026 - renovação do menu inicial

- Renovada a apresentação do menu com identidade visual de painel de comando NEXUS, detalhes de núcleo e melhor hierarquia entre título, missão, controlos e sinalizador.
- Encurtadas as instruções dos cartões para evitar texto apertado; o botão principal passou a indicar claramente o início da operação e mantém o arranque por Enter.
- Mantidos os controlos e regras de jogo existentes.
- Após feedback do estudante, substituído o painel claro por uma interface escura de operações, com tipografia Trebuchet MS, emblema geométrico do núcleo e destaques turquesa/âmbar.
- Redimensionados e reposicionados os botões de ecrã a partir do tamanho visível do canvas; em ecrãs pequenos mantêm uma área confortável ao toque e acompanham redimensionamentos.
- Preparado o relatório final em formato editável e PDF, com o diário anexado e as secções exigidas no enunciado; o nome completo do estudante foi incluído na capa.
- Na verificação final, `npm test` passou (7/7) e `npm run build` concluiu; o Vite assinalou apenas que o bundle JavaScript excede 500 kB.
- Após revisão do estudante, acrescentada uma conclusão breve ao relatório final antes das referências.
