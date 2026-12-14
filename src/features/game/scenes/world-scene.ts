import Phaser from "phaser";

import { SceneKeys } from "../../../shared/constants/scene-keys";
import { WORLD_CONFIG } from "../world/world.config";
import { PlayerInput } from "../input/player-input";
import { WorldGenerator } from "../world/world-generator";

const PLAYER_SPEED = 240;
const SPRINT_SPEED = 120;
const PLAYER_RADIUS = 18;

export class WorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Arc;
  private playerInput!: PlayerInput;
  private worldGenerator!: WorldGenerator;

  constructor() {
    super(SceneKeys.World);
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#f3e1b3");

    this.createWorld();
    this.createPlayer();
    this.createCollisions();

    this.playerInput = new PlayerInput(this);
    this.setupCamera();
  }

  private createWorld(): void {
    this.worldGenerator = new WorldGenerator(this);
    this.worldGenerator.generate();
  }
  private createCollisions(): void {
    this.physics.add.collider(this.player, this.worldGenerator.getResources());
  }

  private createPlayer(): void {
    const { x, y } = WORLD_CONFIG.playerSpawn;

    this.player = this.add.circle(x, y, PLAYER_RADIUS, 0x60a5fa);

    this.player.setStrokeStyle(3, 0xffffff);

    this.physics.add.existing(this.player);

    const body = this.player.body as Phaser.Physics.Arcade.Body;

    body.setCircle(PLAYER_RADIUS);
    body.setCollideWorldBounds(true);
  }

  private setupCamera(): void {
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
  }

  update(): void {
    this.updateMovement();
  }

  private updateMovement(): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const input = this.playerInput.getMovement();

    const speed = PLAYER_SPEED + (input.sprinting ? SPRINT_SPEED : 0);

    body.setVelocity(input.x * speed, input.y * speed);
  }

  shutdown(): void {
    this.playerInput?.destroy();
  }
}
