import { SceneKeys } from "../../../shared/constants/scene-keys";
import Phaser from "phaser";

export class BootScene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Boot);
  }

  create(): void {
    this.scene.start(SceneKeys.World);
  }
}
