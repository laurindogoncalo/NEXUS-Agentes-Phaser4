# NEXUS: Operação Autonomia

**Trabalho de Sistemas Multimédia - 2026/2027**  
**Estudante:** Laurindo Samunga Gonçalo  
**Curso:** Engenharia da Computação Gráfica e Multimédia  
**Tema:** Agentes inteligentes e tomada de decisão  
**Repositório:** https://github.com/laurindogoncalo/NEXUS-Agentes-Phaser4

## Objetivo e descrição

NEXUS: Operação Autonomia é um jogo original de plataformas 2D para browser, desenvolvido em JavaScript com Phaser 4. O jogador controla um robô de manutenção numa instalação tecnológica. Em cada nível recolhe três núcleos de energia, evita agentes de segurança autónomos e alcança a saída. A saída só fica acessível depois da recolha dos três núcleos.

O objetivo é concluir os dois níveis, obter pontuação e preservar as vidas disponíveis. O tema de agentes inteligentes e tomada de decisão influencia diretamente a partida: os agentes observam o jogador e escolhem objetivos por meio de uma máquina de estados e de um sistema de utilidade.

## Funcionalidades implementadas

- Dois níveis com plataformas, três núcleos por nível, saída bloqueada, progressão e dificuldade ajustada.
- Movimento lateral e salto por teclado; botões no ecrã para movimento, salto e sinalizador, cujo tamanho se ajusta ao canvas. No telemóvel, a orientação horizontal é recomendada.
- HUD com nível, pontuação, vidas, núcleos recolhidos e utilizações do sinalizador.
- Três vidas, dano com invulnerabilidade temporária, ecrãs de vitória e derrota e possibilidade de reiniciar.
- Agentes de segurança com patrulha, deteção, perseguição, investigação e regresso à rota.
- Sinalizador temporário com duas utilizações por nível, capaz de atrair um agente para o local onde foi ativado.
- Aleatoriedade controlada na escolha de posições seguras para os núcleos; a seleção permanece limitada a posições pré-definidas e alcançáveis.
- Colisões e gravidade com Arcade Physics. Efeitos sonoros sintetizados em tempo real pela Web Audio API para ações como salto, recolha, dano, sinalizador, deteção, vitória e derrota.
- Personagens, cenários e interface desenhados localmente com Phaser Graphics; não são usados recursos gráficos ou sonoros externos sem créditos.

## Conceitos técnicos de inteligência artificial

**Máquina de estados finitos (FSM).** Cada agente mantém um estado entre `PATROL`, `DETECT`, `CHASE`, `INVESTIGATE` e `RETURN`. A visibilidade, a distância, os temporizadores e a chegada a pontos de rota determinam as transições. Por exemplo, a deteção continuada leva à perseguição; perder o jogador leva à investigação e, depois, ao regresso à patrulha. A FSM evita mudanças arbitrárias e organiza a execução do comportamento.

**Utility AI.** Em cada atualização, o agente compara valores para perseguir o jogador, proteger um núcleo ou investigar o sinalizador. A perseguição combina distância inversa normalizada e visibilidade (`0,45 × distância + 0,35 × visibilidade`); a proteção usa proximidade ao núcleo (`0,30 × proximidade`); a investigação usa proximidade ao sinalizador (`1,00 × proximidade`). O agente escolhe a ação com maior pontuação. Quando investigar vence, a FSM passa a `INVESTIGATE` e mantém o objetivo enquanto o sinalizador está ativo.

Os conceitos têm papéis diferentes e complementares: a Utility AI escolhe a prioridade atual e a FSM executa o comportamento correspondente. Ambos influenciam o movimento dos agentes durante o jogo, não sendo apenas elementos narrativos ou visuais.

## Problema técnico e solução

Durante a validação, um degrau no segundo nível não podia ser alcançado com o salto disponível. A primeira abordagem foi tentar subir a rota como estava; a observação do jogador confirmou que a progressão era frustrante. Para diagnosticar o problema, foi estimada a altura máxima ideal de um salto: com impulso vertical de 430 e gravidade de 900, `v²/(2g)` resulta em aproximadamente 103 unidades. Alguns desníveis tinham 110 a 124 unidades.

A solução foi baixar as plataformas de subida para desníveis de cerca de 80 a 84 unidades e reposicionar os núcleos afetados. Depois, o número de agentes do nível 2 foi reduzido de três para dois para equilibrar o desafio sem remover a pressão da IA. A proposta de dois níveis foi mantida.

## Contributos humanos e apoio de IA

O estudante definiu e manteve a ideia central e a proposta aprovada, escolheu as mecânicas a conservar, identificou problemas ao jogar, avaliou as sugestões e decidiu os ajustes ao nível 2, aos controlos e ao aspeto visual. Também validou a partida completa no browser e deve conseguir explicar e alterar o código na defesa.

ChatGPT/Codex e GitHub Copilot foram usados como apoio à aprendizagem e ao desenvolvimento: explicação de APIs e erros, sugestões e revisão de código, apoio a testes, documentação e elementos visuais gerados por código. O estudante selecionou, adaptou e verificou as alterações utilizadas. O diário em anexo regista as utilizações relevantes e as decisões tomadas; não foram usados recursos externos sem crédito.

## Melhorias futuras

Como trabalho futuro, propõe-se testar os controlos em mais modelos de telemóvel e browsers, criar spritesheets originais com mais detalhe, acrescentar opções de volume e acessibilidade, e otimizar o tamanho do bundle de produção. Estas melhorias não substituem os requisitos funcionais já implementados.

## Conclusão

NEXUS transforma o tema de agentes inteligentes e tomada de decisão em comportamentos observáveis durante a partida: a FSM organiza os estados dos agentes e a Utility AI escolhe as suas prioridades. A validação do percurso e o ajuste do nível 2 ajudaram a tornar o desafio alcançável sem retirar a pressão dos agentes. O projeto fica preparado para demonstração e defesa, com limitações e melhorias futuras identificadas.

## Repositório e referências

Código-fonte e histórico Git: https://github.com/laurindogoncalo/NEXUS-Agentes-Phaser4  
Enunciado: *Trabalho - Phaser.io (Phaser V4), Sistemas Multimédia, 2026/2027*.  
Proposta inicial aprovada: `Relatorio_Inicial_NEXUS_Phaser4.pdf`.  
Créditos dos recursos: `ASSET_CREDITS.md`.

---

# Anexo A - Diário de desenvolvimento

O diário integral consta no ficheiro `DIARIO_DESENVOLVIMENTO.md` e está incluído nas páginas seguintes deste PDF.

