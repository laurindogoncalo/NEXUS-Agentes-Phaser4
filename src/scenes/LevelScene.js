import Phaser from 'phaser';
import { LevelManager } from '../config/LevelManager.js';
import { GAME_SETTINGS } from '../config/GameConstants.js';
import { Player } from '../entities/Player.js';
import { SecurityAgent } from '../entities/SecurityAgent.js';
import { EnergyCore } from '../entities/EnergyCore.js';
import { DistractionBeacon } from '../entities/DistractionBeacon.js';
import { AudioFeedback } from '../audio/AudioFeedback.js';

export class LevelScene extends Phaser.Scene {
  constructor() {
    super('LevelScene');
  }

  create() {
    this.audioFeedback = new AudioFeedback();
    this.levelManager = new LevelManager();
    this.levelNumber = this.registry.get('level') || 1;
    this.level = this.levelManager.getLevel(this.levelNumber);
    this.coresCollected = 0;
    this.beaconUses = GAME_SETTINGS.beaconUsesPerLevel;
    this.beacon = null;
    this.ending = false;

    this.createTextures();
    this.createAnimations();
    this.createWorld();
    this.createPlayer();
    this.createCores();
    this.createAgents();
    this.createExit();
    this.createHud();
    this.configureControls();
    this.createTouchControls();
    this.configureCollisions();
  }

  createTextures() {
    if (this.textures.exists('player_idle')) return;

    const makeRect = (key, width, height, color, border = null) => {
      const graphics = this.add.graphics();
      graphics.fillStyle(color, 1).fillRoundedRect(0, 0, width, height, 4);
      if (border !== null) graphics.lineStyle(3, border).strokeRoundedRect(0, 0, width, height, 4);
      graphics.generateTexture(key, width, height);
      graphics.destroy();
    };

    const createPlayerBot = (key, pose = 'idle') => {
      const graphics = this.add.graphics();
      const step = pose === 'run' ? 1 : pose === 'run_alt' ? -1 : 0;
      const lifted = pose === 'jump' ? -2 : 0;
      const outline = 0x17324d;
      const eyeColor = pose === 'idle_alt' ? 0x36a5b1 : 0x79f0e2;

      // Antena e cabeça com visor luminoso.
      graphics.lineStyle(2, outline).lineBetween(16, 5, 16, 1);
      graphics.fillStyle(0xf0ca4a).fillCircle(16, 2, 2);
      graphics.fillStyle(0xd9f4f3).fillRoundedRect(7, 5 + lifted, 18, 14, 3);
      graphics.lineStyle(2, outline).strokeRoundedRect(7, 5 + lifted, 18, 14, 3);
      graphics.fillStyle(0x17324d).fillRoundedRect(10, 9 + lifted, 12, 6, 2);
      graphics.fillStyle(eyeColor).fillRect(12, 11 + lifted, 3, 2);
      graphics.fillStyle(eyeColor).fillRect(17, 11 + lifted, 3, 2);

      // Tronco e painel de energia NEXUS.
      graphics.fillStyle(0x2d819e).fillRoundedRect(5, 20 + lifted, 22, 17, 3);
      graphics.lineStyle(2, outline).strokeRoundedRect(5, 20 + lifted, 22, 17, 3);
      graphics.fillStyle(0x75d8d6).fillRoundedRect(10, 23 + lifted, 12, 9, 2);
      graphics.fillStyle(0x17324d).fillRoundedRect(13, 25 + lifted, 6, 5, 1);
      graphics.fillStyle(0xf0ca4a).fillCircle(16, 27 + lifted, 2);
      graphics.fillStyle(0xb9f6ec).fillRect(7, 21 + lifted, 4, 2);
      graphics.fillStyle(0xb9f6ec).fillRect(21, 21 + lifted, 4, 2);

      // Braços, pernas e botas mudam ligeiramente de posição ao correr.
      graphics.fillStyle(0x54b8c5).fillRoundedRect(1, 21 + lifted + step, 5, 13, 2);
      graphics.lineStyle(1, outline).strokeRoundedRect(1, 21 + lifted + step, 5, 13, 2);
      graphics.fillStyle(0x54b8c5).fillRoundedRect(26, 21 + lifted - step, 5, 13, 2);
      graphics.lineStyle(1, outline).strokeRoundedRect(26, 21 + lifted - step, 5, 13, 2);
      graphics.fillStyle(0x31536c).fillRoundedRect(8 + step, 36 + lifted, 7, 9 - Math.abs(step), 2);
      graphics.fillStyle(0x31536c).fillRoundedRect(17 - step, 36 + lifted, 7, 9 - Math.abs(step), 2);
      graphics.fillStyle(0x17324d).fillRoundedRect(6 + step, 43 + lifted, 9, 4, 1);
      graphics.fillStyle(0x17324d).fillRoundedRect(17 - step, 43 + lifted, 9, 4, 1);

      graphics.generateTexture(key, 32, 48);
      graphics.destroy();
    };

    const createAgentBot = (key, state = 'patrol', alternate = false) => {
      const graphics = this.add.graphics();
      const outline = 0x18283b;
      const stride = alternate ? 2 : 0;
      const shell = state === 'chase' ? 0x963c51 : state === 'alert' ? 0xd48a3b : 0x9b7750;
      const glow = state === 'chase' ? 0xff6072 : state === 'alert' ? 0xffdf70 : 0xf0ca75;
      const lift = state === 'chase' && alternate ? -1 : 0;

      // Sensor, cabeça blindada e luz de estado.
      graphics.lineStyle(2, outline).lineBetween(20, 5, 20, 1);
      graphics.fillStyle(glow).fillCircle(20, 2, 2);
      graphics.fillStyle(0xd8e3e5).fillRoundedRect(9, 5 + lift, 22, 14, 3);
      graphics.lineStyle(2, outline).strokeRoundedRect(9, 5 + lift, 22, 14, 3);
      graphics.fillStyle(outline).fillRoundedRect(12, 9 + lift, 16, 5, 2);
      graphics.fillStyle(glow).fillRoundedRect(15, 10 + lift, 10, 3, 1);
      graphics.fillStyle(0xf4f7ed).fillCircle(17, 11 + lift, 1);

      // Armadura e insígnia de segurança.
      graphics.fillStyle(shell).fillRoundedRect(5, 20 + lift, 30, 17, 3);
      graphics.lineStyle(2, outline).strokeRoundedRect(5, 20 + lift, 30, 17, 3);
      graphics.fillStyle(0xe4bb76).fillRoundedRect(13, 23 + lift, 14, 10, 2);
      graphics.fillStyle(outline).fillRoundedRect(16, 25 + lift, 8, 6, 1);
      graphics.fillStyle(glow).fillCircle(20, 28 + lift, 2);
      graphics.fillStyle(0xd8e3e5).fillRect(7, 21 + lift, 5, 3);
      graphics.fillStyle(0xd8e3e5).fillRect(28, 21 + lift, 5, 3);

      // Braços e botas pesadas distinguem os agentes do jogador.
      graphics.fillStyle(shell).fillRoundedRect(0, 22 + lift - stride, 6, 14, 2);
      graphics.lineStyle(1, outline).strokeRoundedRect(0, 22 + lift - stride, 6, 14, 2);
      graphics.fillStyle(shell).fillRoundedRect(34, 22 + lift + stride, 6, 14, 2);
      graphics.lineStyle(1, outline).strokeRoundedRect(34, 22 + lift + stride, 6, 14, 2);
      graphics.fillStyle(0x344354).fillRoundedRect(10 + stride, 36 + lift, 8, 9, 2);
      graphics.fillStyle(0x344354).fillRoundedRect(22 - stride, 36 + lift, 8, 9, 2);
      graphics.fillStyle(outline).fillRoundedRect(8 + stride, 43 + lift, 11, 4, 1);
      graphics.fillStyle(outline).fillRoundedRect(21 - stride, 43 + lift, 11, 4, 1);

      graphics.generateTexture(key, 40, 48);
      graphics.destroy();
    };

    createPlayerBot('player_idle');
    createPlayerBot('player_idle_alt', 'idle_alt');
    createPlayerBot('player_run_0', 'run');
    createPlayerBot('player_run_1', 'run_alt');
    createPlayerBot('player_jump', 'jump');
    createAgentBot('agent_patrol');
    createAgentBot('agent_alert_0', 'alert');
    createAgentBot('agent_alert_1', 'alert', true);
    createAgentBot('agent_chase_0', 'chase');
    createAgentBot('agent_chase_1', 'chase', true);
    makeRect('platform', 128, 28, 0x45677a, 0x88c8db);
    makeRect('core', 28, 28, 0xf0ca4a, 0xfff0a6);
    makeRect('exit_closed', 54, 72, 0x6d8290, 0x17324d);

    const openDoor = this.add.graphics();
    openDoor.fillStyle(0xe5a92f).fillRoundedRect(0, 0, 54, 72, 5);
    openDoor.lineStyle(3, 0xffe69a).strokeRoundedRect(2, 2, 50, 68, 4);
    openDoor.fillStyle(0x102b45).fillRoundedRect(8, 10, 38, 58, 3);
    openDoor.fillStyle(0x39a9a5).fillRoundedRect(12, 15, 30, 48, 3);
    openDoor.fillStyle(0x72e6d3, 0.9).fillRoundedRect(17, 20, 20, 36, 2);
    openDoor.fillStyle(0xffe69a).fillRect(25, 16, 4, 43);
    openDoor.fillStyle(0xfff4bd).fillCircle(27, 35, 7);
    openDoor.fillStyle(0xf0b83b).fillRect(4, 9, 5, 54);
    openDoor.fillStyle(0xf0b83b).fillRect(45, 9, 5, 54);
    openDoor.generateTexture('exit_open', 54, 72);
    openDoor.destroy();
  }

  createAnimations() {
    if (this.anims.exists('player_idle')) return;
    this.anims.create({ key: 'player_idle', frames: [{ key: 'player_idle' }, { key: 'player_idle_alt' }], frameRate: 2, repeat: -1 });
    this.anims.create({ key: 'player_run', frames: [{ key: 'player_run_0' }, { key: 'player_run_1' }], frameRate: 8, repeat: -1 });
    this.anims.create({ key: 'player_jump', frames: [{ key: 'player_jump' }], frameRate: 1, repeat: -1 });
    this.anims.create({ key: 'agent_patrol', frames: [{ key: 'agent_patrol' }, { key: 'agent_patrol' }], frameRate: 2, repeat: -1 });
    this.anims.create({ key: 'agent_alert', frames: [{ key: 'agent_alert_0' }, { key: 'agent_alert_1' }], frameRate: 6, repeat: -1 });
    this.anims.create({ key: 'agent_chase', frames: [{ key: 'agent_chase_0' }, { key: 'agent_chase_1' }], frameRate: 8, repeat: -1 });
  }

  createWorld() {
    const worldWidth = this.level.worldWidth;
    this.physics.world.setBounds(0, 0, worldWidth, 720);
    this.cameras.main.setBounds(0, 0, worldWidth, 720);
    this.add.rectangle(worldWidth / 2, 360, worldWidth, 720, 0x0a1d31).setDepth(-20);
    this.createBackdrop();
    this.platforms = this.physics.add.staticGroup();
    this.level.platforms.forEach(([x, y, width, height]) => {
      const platform = this.platforms.create(x, y, 'platform');
      platform.setDisplaySize(width, height).refreshBody();
    });
  }

  createBackdrop() {
    const art = this.add.graphics().setDepth(-15);
    const coreLevel = this.levelNumber === 2;
    const worldWidth = this.level.worldWidth;

    // Painéis escuros e grelha técnica mantêm o contraste dos elementos jogáveis.
    art.fillStyle(0x102b45, 1).fillRect(0, 92, worldWidth, 540);
    art.fillStyle(0x143550, 0.72).fillRect(0, 92, worldWidth, 16);
    art.fillStyle(0x07172a, 0.65).fillRect(0, 108, worldWidth, 18);
    art.lineStyle(1, 0x2d6078, 0.25);
    for (let y = 160; y < 630; y += 64) art.lineBetween(0, y, worldWidth, y);
    for (let x = 32; x < worldWidth; x += 64) art.lineBetween(x, 126, x, 632);

    // Bastidores de servidores e luzes de estado nas laterais da sala.
    const rackXs = [26, 82, 1138, 1194, worldWidth - 142, worldWidth - 86];
    rackXs.forEach((x, index) => {
      art.fillStyle(0x081a2b, 0.78).fillRect(x, 176, 38, 300);
      art.lineStyle(2, 0x315b70, 0.8).strokeRect(x, 176, 38, 300);
      for (let y = 192; y < 456; y += 34) {
        art.fillStyle(index % 2 === 0 ? 0x17435c : 0x1a3e56, 0.95).fillRect(x + 6, y, 26, 22);
        art.fillStyle(y % 3 === 0 ? 0x55d1ba : 0xe4bb76, 0.85).fillRect(x + 10, y + 7, 4, 4);
        art.fillStyle(0x5c8798, 0.55).fillRect(x + 18, y + 7, 10, 3);
        art.fillStyle(0x5c8798, 0.4).fillRect(x + 18, y + 13, 7, 3);
      }
    });

    if (coreLevel) {
      // O laboratório central mostra a rede de sensores e o núcleo autónomo.
      const cx = worldWidth / 2;
      const cy = 320;
      art.lineStyle(3, 0x53b9c9, 0.2).strokeCircle(cx, cy, 190);
      art.lineStyle(2, 0x53b9c9, 0.28).strokeCircle(cx, cy, 152);
      art.lineStyle(1, 0x86d9dc, 0.3).strokeCircle(cx, cy, 104);
      art.fillStyle(0x14506b, 0.4).fillCircle(cx, cy, 74);
      art.fillStyle(0x1c8292, 0.35).fillCircle(cx, cy, 48);

      const nodes = [[cx - 155, 225], [cx + 150, 214], [cx + 190, 355], [cx + 70, 462], [cx - 125, 420]];
      art.lineStyle(2, 0x67c7d0, 0.3);
      nodes.forEach(([x, y]) => art.lineBetween(cx, cy, x, y));
      nodes.forEach(([x, y], index) => {
        art.fillStyle(index % 2 === 0 ? 0x69d8d3 : 0xf0ca4a, 0.7).fillCircle(x, y, 6);
        art.lineStyle(2, 0x82e0dd, 0.45).strokeCircle(x, y, 12);
      });
      art.fillStyle(0x75e1d7, 0.75).fillCircle(cx, cy, 7);
    } else {
      // Cabos, condutas e caixas técnicas caracterizam a ala de manutenção.
      art.fillStyle(0x183d55, 0.9).fillRect(0, 138, worldWidth, 10);
      art.fillStyle(0x234f65, 0.9).fillRect(0, 148, worldWidth, 4);
      art.lineStyle(4, 0x35718a, 0.48);
      art.lineBetween(160, 148, 160, 246);
      art.lineBetween(160, 246, 254, 246);
      art.lineBetween(1090, 148, 1090, 212);
      art.lineBetween(1090, 212, 1018, 212);
      art.fillStyle(0x17435c, 0.95).fillRoundedRect(130, 244, 62, 46, 4);
      art.fillStyle(0x17435c, 0.95).fillRoundedRect(1058, 210, 62, 46, 4);
      art.lineStyle(2, 0x67c7d0, 0.8).strokeRoundedRect(130, 244, 62, 46, 4);
      art.lineStyle(2, 0x67c7d0, 0.8).strokeRoundedRect(1058, 210, 62, 46, 4);
      art.fillStyle(0xf0ca4a, 0.8).fillRect(142, 257, 12, 8);
      art.fillStyle(0x62d4c6, 0.8).fillRect(166, 257, 14, 4);
      art.fillStyle(0x62d4c6, 0.8).fillRect(1070, 224, 12, 8);
      art.fillStyle(0xf0ca4a, 0.8).fillRect(1094, 224, 14, 4);
    }

    // Pequenas balizas de circuito ligam visualmente a arquitetura aos agentes inteligentes.
    const circuitPoints = coreLevel
      ? [[294, 180], [978, 164], [310, 504], [970, 520]]
      : [[310, 188], [570, 202], [770, 186], [980, 188], [420, 470], [850, 500], [worldWidth - 180, 190], [worldWidth - 220, 500]];
    circuitPoints.forEach(([x, y], index) => {
      art.lineStyle(1, 0x62c8ca, 0.35).lineBetween(x - 24, y, x + 24, y);
      art.fillStyle(index % 2 === 0 ? 0x62d4c6 : 0xf0ca4a, 0.6).fillCircle(x, y, 3);
      art.fillStyle(0x62c8ca, 0.25).fillRect(x - 10, y + 10, 20, 2);
    });
  }

  createPlayer() {
    const start = this.level.playerStart;
    this.player = new Player(this, start.x, start.y);
    this.cameras.main.startFollow(this.player, false, 0.08, 0.04);
  }

  createCores() {
    const slots = Phaser.Utils.Array.Shuffle([...this.level.coreSlots]);
    this.cores = this.physics.add.group({ allowGravity: false });
    slots.forEach((slot) => {
      const core = new EnergyCore(this, slot.x, slot.y);
      this.cores.add(core);
      core.spawnPulse();
    });
  }

  createAgents() {
    this.agents = [];
    this.level.patrols.forEach((patrol) => {
      const direction = Phaser.Math.RND.pick([-1, 1]);
      const agent = new SecurityAgent(this, patrol.x, patrol.y, patrol.route, direction);
      this.agents.push(agent);
    });
  }

  createExit() {
    this.exitGlow = this.add.ellipse(this.level.exit.x, this.level.exit.y, 88, 104, 0xf0b83b, 0.28)
      .setDepth(-1)
      .setVisible(false);
    this.exit = this.physics.add.staticSprite(this.level.exit.x, this.level.exit.y, 'exit_closed');
    this.exit.setDepth(1);
    this.exit.body.setSize(54, 72).setOffset(0, 0);
  }

  createHud() {
    this.add.rectangle(640, 46, 1280, 92, 0x071b33).setScrollFactor(0).setDepth(20);
    this.levelText = this.add.text(40, 28, `NÍVEL ${this.levelNumber}/${this.levelManager.levels.length}`, {
      fontFamily: 'Arial', fontSize: '20px', fontStyle: 'bold', color: '#ffffff'
    }).setScrollFactor(0).setDepth(21);
    this.scoreText = this.add.text(300, 28, '', this.hudStyle()).setScrollFactor(0).setDepth(21);
    this.livesText = this.add.text(560, 28, '', this.hudStyle()).setScrollFactor(0).setDepth(21);
    this.coresText = this.add.text(760, 28, '', this.hudStyle()).setScrollFactor(0).setDepth(21);
    this.beaconText = this.add.text(950, 28, '', this.hudStyle()).setScrollFactor(0).setDepth(21);
    this.statusText = this.add.text(640, 660, '', {
      fontFamily: 'Arial', fontSize: '20px', fontStyle: 'bold', color: '#17324d', align: 'center',
      backgroundColor: '#f7fbff', padding: { x: 16, y: 8 }
    }).setOrigin(0.5).setScrollFactor(0).setDepth(21).setVisible(false);
    this.updateHud();
  }

  hudStyle() {
    return { fontFamily: 'Arial', fontSize: '20px', fontStyle: 'bold', color: '#88e2d8' };
  }

  configureControls() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys('A,D,W,E');
    this.touchInput = { left: false, right: false, jumpPressed: false };
    this.activeTouchActions = new Map();
  }

  createTouchControls() {
    // Os botões ficam disponíveis no computador e no telemóvel, sempre fixos à câmara.
    this.statusText.setPosition(640, 525);
    this.touchHint = this.add.text(640, 574, 'USA OS BOTÕES DO ECRÃ', {
      fontFamily: 'Arial', fontSize: '14px', fontStyle: 'bold', color: '#b9f6ec',
      backgroundColor: '#071b33', padding: { x: 8, y: 4 }
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30);

    // A dica fica visível durante cinco segundos e depois liberta o cenário.
    this.time.delayedCall(5000, () => {
      this.tweens.add({
        targets: this.touchHint,
        alpha: 0,
        duration: 300,
        onComplete: () => this.touchHint.setVisible(false)
      });
    });

    this.touchControls = [
      this.createTouchButton('◀', 'left', 76, 70),
      this.createTouchButton('▶', 'right', 76, 70),
      this.createTouchButton('SALTAR', 'jump', 92, 70),
      this.createTouchButton('E', 'beacon', 70, 70)
    ];
    this.layoutTouchControls();
    this.scale.on('resize', this.layoutTouchControls, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.layoutTouchControls, this);
    });

    // Libertar o dedo fora do botão também termina o movimento contínuo.
    this.input.on('pointerup', this.releaseTouchPointer, this);
    this.input.on('pointerupoutside', this.releaseTouchPointer, this);
  }

  createTouchButton(label, action, width = 76, height = 70) {
    const button = this.add.rectangle(0, 0, width, height, 0x0b243d, 0.72)
      .setStrokeStyle(3, 0x88c8db)
      .setScrollFactor(0)
      .setDepth(30)
      .setInteractive();
    const labelText = this.add.text(0, 0, label, {
      fontFamily: 'Arial', fontSize: label === 'SALTAR' ? '14px' : '25px',
      fontStyle: 'bold', color: '#ffffff', align: 'center'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(31);

    button.on('pointerdown', (pointer) => {
      button.setFillStyle(0x1da39b, 0.92);
      if (action === 'jump') {
        this.touchInput.jumpPressed = true;
      } else if (action === 'beacon') {
        this.activateBeacon();
      } else {
        this.activeTouchActions.set(pointer.id, action);
        this.updateTouchDirections();
      }
    });
    button.on('pointerup', (pointer) => {
      button.setFillStyle(0x0b243d, 0.78);
      this.releaseTouchPointer(pointer);
    });
    button.on('pointerupoutside', (pointer) => {
      button.setFillStyle(0x0b243d, 0.78);
      this.releaseTouchPointer(pointer);
    });

    return { button, labelText, label, action, width, height };
  }

  layoutTouchControls() {
    if (!this.touchControls?.length) return;

    // O canvas pode encolher com Scale.FIT. Dimensionamos em píxeis visíveis
    // para os botões continuarem confortáveis ao toque em telemóveis.
    const canvasBounds = this.game.canvas.getBoundingClientRect();
    const displayScale = canvasBounds.width / this.game.canvas.width;
    if (!displayScale) return;

    const targetPixels = Phaser.Math.Clamp(canvasBounds.width * 0.07, 68, 96);
    const size = Phaser.Math.Clamp(targetPixels / displayScale, 66, 164);
    const height = size * 0.9;
    const margin = 12 / displayScale;
    const gap = 10 / displayScale;
    const bottomY = 720 - margin - height / 2;
    const [left, right, jump, beacon] = this.touchControls;

    const leftWidth = size;
    const rightWidth = size;
    const jumpWidth = size * 1.35;
    const beaconWidth = size * 0.95;
    const leftX = margin + leftWidth / 2;
    const rightX = leftX + leftWidth / 2 + gap + rightWidth / 2;
    const beaconX = 1280 - margin - beaconWidth / 2;
    const jumpX = beaconX - beaconWidth / 2 - gap - jumpWidth / 2;

    [
      [left, leftX, leftWidth],
      [right, rightX, rightWidth],
      [jump, jumpX, jumpWidth],
      [beacon, beaconX, beaconWidth]
    ].forEach(([control, x, width]) => {
      control.button.setPosition(x, bottomY).setDisplaySize(width, height);
      control.labelText.setPosition(x, bottomY);
      const fontSize = control.label === 'SALTAR' ? size * 0.19 : size * 0.34;
      control.labelText.setFontSize(Math.round(fontSize));
      control.button.input.hitArea.setSize(control.width, control.height);
    });
  }

  releaseTouchPointer(pointer) {
    if (!this.activeTouchActions?.delete(pointer.id)) return;
    this.updateTouchDirections();
  }

  updateTouchDirections() {
    const heldActions = [...this.activeTouchActions.values()];
    this.touchInput.left = heldActions.includes('left');
    this.touchInput.right = heldActions.includes('right');
  }

  configureCollisions() {
    this.physics.add.collider(this.player, this.platforms);
    this.agents.forEach((agent) => this.physics.add.collider(agent, this.platforms));
    this.physics.add.overlap(this.player, this.cores, this.collectCore, null, this);
    this.agents.forEach((agent) => {
      this.physics.add.overlap(this.player, agent, () => this.handleAgentCollision(agent), null, this);
    });
    this.physics.add.overlap(this.player, this.exit, this.tryExit, null, this);

    this.keys.E.on('down', () => this.activateBeacon());
  }

  update(time, delta) {
    if (this.ending) return;
    this.player.update(this.cursors, this.keys, this.touchInput);
    this.agents.forEach((agent) => agent.updateAgent(this.player, this.beacon, this.cores, time, delta));
    this.updateAgentStatus();

    if (this.beacon && !this.beacon.isActive(time)) {
      this.beacon.destroy();
      this.beacon = null;
    }
  }

  collectCore(player, core) {
    core.disableBody(true, true);
    this.coresCollected += 1;
    const score = this.registry.get('score') + GAME_SETTINGS.coreScore;
    this.registry.set('score', score);
    this.audioFeedback.play('core');
    this.updateHud();

    if (this.coresCollected === 3) {
      this.exit.setTexture('exit_open');
      this.exitGlow.setVisible(true);
      this.tweens.add({ targets: this.exitGlow, alpha: 0.7, duration: 650, yoyo: true, repeat: -1 });
      this.showStatus('Saída ativada - alcança a porta!', 3500);
      this.statusText.setStyle({ color: '#ffd66b', backgroundColor: '#0a1d31' });
    } else {
      this.showStatus(`Núcleo recolhido (${this.coresCollected}/3)`);
    }
  }

  showStatus(message, durationMs = 2400) {
    this.statusHideEvent?.remove(false);
    this.statusFadeTween?.stop();
    this.statusText.setText(message).setVisible(true).setAlpha(1);
    this.statusHideEvent = this.time.delayedCall(durationMs, () => {
      this.statusFadeTween = this.tweens.add({
        targets: this.statusText,
        alpha: 0,
        duration: 250,
        onComplete: () => this.statusText.setVisible(false).setAlpha(1)
      });
    });
  }

  activateBeacon() {
    if (this.ending || this.beaconUses <= 0) return;
    if (this.beacon) this.beacon.destroy();
    this.beaconUses -= 1;
    this.beacon = new DistractionBeacon(this, this.player.x, this.player.y - 20);
    this.audioFeedback.play('beacon');
    this.updateHud();
  }

  handleAgentCollision(agent) {
    if (this.player.takeDamage(this)) {
      if (this.player.invulnerable) agent.setVelocity(-agent.body.velocity.x * 0.5, -150);
    }
  }

  tryExit() {
    if (this.ending) return;
    if (this.coresCollected < 3) {
      this.showStatus('A saída permanece bloqueada');
      return;
    }

    this.ending = true;
    const bonus = this.registry.get('score') + GAME_SETTINGS.levelScoreBonus;
    this.registry.set('score', bonus);

    if (this.levelNumber < this.levelManager.levels.length) {
      this.registry.set('level', this.levelNumber + 1);
      this.time.delayedCall(700, () => this.scene.restart());
    } else {
      this.time.delayedCall(500, () => {
        this.audioFeedback.play('victory');
        this.scene.start('ResultScene', { result: 'victory', score: this.registry.get('score') });
      });
    }
  }

  flashHud() {
    this.cameras.main.flash(180, 255, 100, 100);
  }

  updateHud() {
    this.scoreText?.setText(`PONTOS ${this.registry.get('score') || 0}`);
    this.livesText?.setText(`VIDAS ${this.registry.get('lives') || 0}`);
    this.coresText?.setText(`NÚCLEOS ${this.coresCollected}/3`);
    this.beaconText?.setText(`SINALIZADOR ${this.beaconUses}`);
  }

  updateAgentStatus() {
    if (!this.statusText || this.agents.length === 0) return;
    const states = this.agents.map((agent) => agent.stateMachine.state).join(' · ');
    if (!this.coresCollected && this.statusText.active && states !== this.lastAgentStatus) {
      this.lastAgentStatus = states;
      this.showStatus(`Agentes: ${states}`, 2200);
    }
  }
}
