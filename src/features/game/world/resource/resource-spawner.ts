import Phaser from "phaser";
import { TNodeType } from "../../../../shared/types/objects/resource.types";
import { ResourceNode } from "../../entities/resource.entity";

export class ResourceSpawner {
  constructor(private readonly scene: Phaser.Scene) {}

  spawn(type: TNodeType, x: number, y: number): ResourceNode {
    return new ResourceNode(this.scene, x, y, type);
  }
}
