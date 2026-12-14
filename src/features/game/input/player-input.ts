import Phaser from "phaser";

export interface PlayerMovementInput {
  x: number;
  y: number;
  sprinting: boolean;
}

export class PlayerInput {
  private readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys;

  private readonly keys: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    SHIFT: Phaser.Input.Keyboard.Key;
  };

  constructor(scene: Phaser.Scene) {
    const keyboard = scene.input.keyboard;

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

  getMovement(): PlayerMovementInput {
    let x = 0;
    let y = 0;

    if (this.keys.A.isDown || this.cursors.left.isDown) x -= 1;
    if (this.keys.D.isDown || this.cursors.right.isDown) x += 1;
    if (this.keys.W.isDown || this.cursors.up.isDown) y -= 1;
    if (this.keys.S.isDown || this.cursors.down.isDown) y += 1;

    const length = Math.hypot(x, y);

    if (length > 0) {
      x /= length;
      y /= length;
    }

    return {
      x,
      y,
      sprinting: this.keys.SHIFT.isDown,
    };
  }

  destroy(): void {
    this.keys.W.destroy();
    this.keys.A.destroy();
    this.keys.S.destroy();
    this.keys.D.destroy();
    this.keys.SHIFT.destroy();
  }
}
