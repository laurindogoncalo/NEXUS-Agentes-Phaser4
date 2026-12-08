import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    const centerX = 640;

    this.cameras.main.setBackgroundColor('#061422');
    this.add.rectangle(centerX, 360, 1280, 720, 0x061422);

    // Painel de operações escuro com contorno luminoso.
    this.add.rectangle(centerX, 360, 1040, 520, 0x16b8b0);
    this.add.rectangle(centerX, 360, 1034, 514, 0x0d263b);
    this.add.rectangle(centerX, 360, 1018, 498, 0x102c42);
    this.add.rectangle(centerX, 112, 1018, 3, 0x20c7bd);
    this.add.rectangle(190, 160, 3, 54, 0x20c7bd);
    this.add.rectangle(1090, 160, 3, 54, 0x20c7bd);

    // Emblema próprio: núcleo central dentro de um marco hexagonal.
    const emblem = this.add.graphics();
    emblem.lineStyle(3, 0x20c7bd, 1);
    emblem.beginPath();
    emblem.moveTo(488, 139);
    emblem.lineTo(500, 132);
    emblem.lineTo(512, 139);
    emblem.lineTo(512, 153);
    emblem.lineTo(500, 160);
    emblem.lineTo(488, 153);
    emblem.closePath();
    emblem.strokePath();
    emblem.fillStyle(0xf0c85a, 1);
    emblem.fillCircle(500, 146, 4);

    this.add.text(centerX, 153, 'NEXUS', {
      fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '58px', fontStyle: 'bold', color: '#e8fbff',
      letterSpacing: 8
    }).setOrigin(0.5);
    this.add.text(centerX, 222, 'OPERAÇÃO AUTONOMIA', {
      fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '25px', fontStyle: 'bold', color: '#20c7bd',
      letterSpacing: 2
    }).setOrigin(0.5);
    this.add.text(centerX, 270, 'RECUPERA OS NÚCLEOS. ESCAPA À SEGURANÇA AUTÓNOMA.', {
      fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '16px', fontStyle: 'bold', color: '#b0c9d5',
      letterSpacing: 1
    }).setOrigin(0.5);

    const touchDevice = this.sys.game.device.input.touch;
    this.createInfo(350, '01  /  MISSÃO', 'Recolhe os 3 núcleos\ne alcança a saída', 0x20c7bd);
    this.createInfo(
      640,
      '02  /  CONTROLOS',
      touchDevice ? 'Roda o dispositivo\ne usa os botões no ecrã' : 'A/D ou ←/→ para mover\nESPAÇO salta · E lança o sinalizador',
      0x6688ff
    );
    this.createInfo(930, '03  /  SINALIZADOR', 'Atrai os agentes\n2 utilizações por nível', 0xf0c85a);

    this.add.text(centerX, 570, 'PREPARA-TE PARA A OPERAÇÃO', {
      fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '12px', fontStyle: 'bold', color: '#7fa2b8',
      letterSpacing: 2
    }).setOrigin(0.5);

    const button = this.add.rectangle(centerX, 500, 380, 66, 0x12a9a2)
      .setStrokeStyle(2, 0x5de4dc)
      .setInteractive({ useHandCursor: true });
    const buttonText = this.add.text(centerX, 500, 'INICIAR OPERAÇÃO', {
      fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '23px', fontStyle: 'bold', color: '#061d2e',
      letterSpacing: 1
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    const startGame = () => {
      this.registry.set('level', 1);
      this.registry.set('score', 0);
      this.registry.set('lives', 3);
      this.scene.start('LevelScene');
    };

    button.on('pointerover', () => {
      button.setFillStyle(0xf0c85a).setStrokeStyle(2, 0xffe6a0);
      buttonText.setScale(1.04);
    });
    button.on('pointerout', () => {
      button.setFillStyle(0x12a9a2).setStrokeStyle(2, 0x5de4dc);
      buttonText.setScale(1);
    });
    button.on('pointerdown', startGame);
    buttonText.on('pointerdown', startGame);
    this.input.keyboard.once('keydown-ENTER', startGame);
  }

  createInfo(x, title, text, accentColor) {
    this.add.rectangle(x, 390, 260, 128, 0x15384e)
      .setStrokeStyle(2, 0x31556a);
    this.add.rectangle(x - 128, 390, 4, 124, accentColor);
    this.add.text(x, 355, title, {
      fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '16px', fontStyle: 'bold', color: '#e1f3f8',
      letterSpacing: 0.5
    }).setOrigin(0.5);
    this.add.text(x, 408, text, {
      fontFamily: 'Trebuchet MS, Arial, sans-serif', fontSize: '16px', align: 'center', color: '#b6d0dc',
      lineSpacing: 7, wordWrap: { width: 230 }
    }).setOrigin(0.5);
  }
}
