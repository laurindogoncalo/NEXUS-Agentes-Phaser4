# Créditos e licença dos recursos

## Estado atual

O jogo usa recursos visuais originais gerados pelo próprio código e não descarrega imagens ou sons externos.
O jogador e os agentes são pequenos robôs desenhados com Phaser Graphics, com poses animadas e cores que distinguem patrulha, alerta e perseguição. As suas dimensões e caixas de colisão mantêm-se iguais.
Os fundos também são desenhados por código: uma ala de manutenção no nível 1 e um laboratório de núcleo central no nível 2.
As plataformas e os núcleos continuam a usar formas geométricas simples; são elementos visuais provisórios. A saída usa uma textura própria desenhada por código e destaca-se em dourado/turquesa quando desbloqueada.

## Recursos originais necessários

| Recurso | Dimensão sugerida | Formato | Quantidade de frames |
|---|---:|---|---:|
| Spritesheet do robô | 128 x 192 px, 32 x 48 por frame | PNG transparente | 4 idle, 6 correr, 2 saltar |
| Spritesheet dos agentes | 160 x 192 px, 40 x 48 por frame | PNG transparente | 4 patrulha, 4 alerta, 4 perseguição |
| Tileset de plataformas e paredes | 128 x 128 px, tiles 32 x 32 | PNG transparente | 16 |
| Núcleo de energia | 28 x 28 px | PNG transparente | 4 animação |
| Sinalizador | 32 x 32 px | PNG transparente | 4 animação |
| Porta de saída | 54 x 72 px | PNG transparente | 2 aberto/fechado |
| Fundo futurista/parallax | 1280 x 720 px por camada | PNG | 3 camadas |
| Som de salto | — | WAV/OGG | 1 |
| Som de recolha | — | WAV/OGG | 1 |
| Som de deteção | — | WAV/OGG | 1 |
| Som de dano | — | WAV/OGG | 1 |
| Som do sinalizador | — | WAV/OGG | 1 |
| Som de vitória | — | WAV/OGG | 1 |
| Som de derrota | — | WAV/OGG | 1 |

Os efeitos sonoros atuais são sintetizados em tempo real com Web Audio API e não dependem de ficheiros.
Qualquer recurso fornecido pelo utilizador deverá manter licença clara e ser listado nesta documentação antes da integração.
