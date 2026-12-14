import Phaser from "phaser";
import { ResourceSpawner } from "./resource/resource-spawner";
import { ResourceSpawnConfig, WORLD_CONFIG } from "./world.config";

export class WorldGenerator {
  private readonly resourceSpawner: ResourceSpawner;
  private readonly resources: Phaser.GameObjects.Group;

  constructor(private readonly scene: Phaser.Scene) {
    this.resourceSpawner = new ResourceSpawner(scene);
    this.resources = scene.add.group();
  }

  generate(): void {
    this.createBounds();
    this.createGrid();
    this.spawnResources(WORLD_CONFIG.resources);
  }

  private createBounds(): void {
    this.scene.physics.world.setBounds(
      0,
      0,
      WORLD_CONFIG.width,
      WORLD_CONFIG.height,
    );

    this.scene.cameras.main.setBounds(
      0,
      0,
      WORLD_CONFIG.width,
      WORLD_CONFIG.height,
    );
  }

  private createGrid(): void {
    const { width, height, gridSize } = WORLD_CONFIG;

    const graphics = this.scene.add.graphics();

    graphics.lineStyle(1, 0x263746, 0.45);

    for (let x = 0; x <= width; x += gridSize) {
      graphics.lineBetween(x, 0, x, height);
    }

    for (let y = 0; y <= height; y += gridSize) {
      graphics.lineBetween(0, y, width, y);
    }

    graphics.lineStyle(4, 0x526779, 0.8);
    graphics.strokeRect(0, 0, width, height);
  }

  private spawnResources(config: ResourceSpawnConfig[]): void {
    const margin = 64;

    for (const resource of config) {
      for (let i = 0; i < resource.count; i++) {
        const x = Phaser.Math.Between(margin, WORLD_CONFIG.width - margin);

        const y = Phaser.Math.Between(margin, WORLD_CONFIG.height - margin);

        this.resourceSpawner.spawn(resource.type, x, y);

        const node = this.resourceSpawner.spawn(resource.type, x, y);
        this.resources.add(node);
      }
    }
  }

  public getResources(): Phaser.GameObjects.Group {
    return this.resources;
  }
}
