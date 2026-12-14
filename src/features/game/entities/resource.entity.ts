import Phaser from "phaser";
import { RESOURCE_CONFIGS } from "../shared/config/resources.config";
import {
  IResourceConfig,
  TNodeType,
} from "../../../shared/types/objects/resource.types";

export class ResourceNode extends Phaser.GameObjects.Arc {
  private health: number;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    public readonly type: TNodeType,
  ) {
    const config: IResourceConfig = RESOURCE_CONFIGS[type];

    super(scene, x, y, config.radius, 0, 360, false, config.color);

    this.health = config.health;

    scene.add.existing(this);

    scene.physics.add.existing(this, true);
    const body = this.body as Phaser.Physics.Arcade.StaticBody;
    body.setCircle(config.radius);
  }

  public readtakeDamage(amount: number): boolean {
    this.health = Math.max(0, this.health - amount);

    if (this.health === 0) {
      this.destroy();
      return true;
    }

    return false;
  }
}
