import Phaser from "phaser";
import { BootScene } from "../scenes/boot-scene";
import { WorldScene } from "../scenes/world-scene";

export function bootstrapClient(container: HTMLDivElement) {
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    width: window.innerWidth,
    parent: container,

    height: window.innerHeight,
    physics: { default: "arcade" },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    dom: {
      createContainer: true,
    },
    scene: [BootScene, WorldScene],
  });

  return { game };
}
