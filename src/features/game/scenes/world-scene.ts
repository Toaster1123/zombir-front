import Phaser from "phaser";
import { SceneKeys } from "../../../shared/constants/scene-keys";

const WORLD_SIZE = 1440;
const PLAYER_SPEED = 240;
const PLAYER_RADIUS = 18;
const GRID_SIZE = 48;

export class WorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Arc;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  private keys!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    SHIFT: Phaser.Input.Keyboard.Key;
  };

  constructor() {
    super(SceneKeys.World);
  }

  create(): void {
    this.createWorld();
    this.createPlayer();
    this.setupInput();
    this.setupCamera();
  }

  private createWorld(): void {
    this.cameras.main.setBackgroundColor("#f3e1b3");

    const graphics = this.add.graphics();

    graphics.lineStyle(1, 0x263746, 0.45);

    for (let x = 0; x <= WORLD_SIZE; x += GRID_SIZE) {
      graphics.lineBetween(x, 0, x, WORLD_SIZE);
    }

    for (let y = 0; y <= WORLD_SIZE; y += GRID_SIZE) {
      graphics.lineBetween(0, y, WORLD_SIZE, y);
    }

    graphics.lineStyle(4, 0x526779, 0.8);
    graphics.strokeRect(0, 0, WORLD_SIZE, WORLD_SIZE);

    this.physics.world.setBounds(0, 0, WORLD_SIZE, WORLD_SIZE);
  }

  private createPlayer(): void {
    this.player = this.add.circle(
      WORLD_SIZE / 2,
      WORLD_SIZE / 2,
      PLAYER_RADIUS,
      0x60a5fa,
    );

    this.player.setStrokeStyle(3, 0xffffff);

    this.physics.add.existing(this.player);

    const body = this.player.body as Phaser.Physics.Arcade.Body;

    body.setCircle(PLAYER_RADIUS);
    body.setCollideWorldBounds(true);
  }

  private setupInput(): void {
    const keyboard = this.input.keyboard;

    if (!keyboard) {
      throw new Error("Keyboard input is unavailable");
    }

    this.cursors = keyboard.createCursorKeys();

    this.keys = {
      W: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      A: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      S: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      D: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      SHIFT: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT),
    };
  }

  private setupCamera(): void {
    const camera = this.cameras.main;

    camera.setBounds(0, 0, WORLD_SIZE, WORLD_SIZE);
    camera.startFollow(this.player, true, 0.1, 0.1);
  }

  update(): void {
    this.updateMovement();
  }

  private updateMovement(): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body;

    let x = 0;
    let y = 0;

    if (this.keys.A.isDown || this.cursors.left.isDown) x -= 1;
    if (this.keys.D.isDown || this.cursors.right.isDown) x += 1;
    if (this.keys.W.isDown || this.cursors.up.isDown) y -= 1;
    if (this.keys.S.isDown || this.cursors.down.isDown) y += 1;

    const direction = new Phaser.Math.Vector2(x, y).normalize();
    const modifier = this.keys.SHIFT.isDown ? 120 : 0;
    body.setVelocity(
      direction.x * (PLAYER_SPEED + modifier),
      direction.y * (PLAYER_SPEED + modifier),
    );
  }
}
