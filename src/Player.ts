import { Graphics } from "pixi.js";

type KeysType = {
  ArrowLeft: boolean;
  ArrowRight: boolean;
  ArrowUp: boolean;
  ArrowDown: boolean;
};

export class Player extends Graphics {
  speed: number;
  keys: KeysType;
  constructor(x: number, y: number, width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
    this.speed = 5;

    // Movement state
    this.keys = {
      ArrowLeft: false,
      ArrowRight: false,
      ArrowUp: false,
      ArrowDown: false,
    };

    // Draw the player
    this.rect(0, 0, width, height);
    this.fill({ color: "yellow" }).stroke({ width: 2, color: "red" });

    // Position it
    this.x = x;
    this.y = y;

    // Listen for key events
    this._bindKeyboard();
  }
  _bindKeyboard() {
    window.addEventListener("keydown", (e) => {
      if (e.code in this.keys) {
        this.keys[e.code as keyof KeysType] = true;
      }

      if (e.code === "Space") this.speed *= 5;
    });

    window.addEventListener("keyup", (e) => {
      if (e.code in this.keys) {
        this.keys[e.code as keyof KeysType] = false;
      }

      if (e.code === "Space") this.speed = 5;
    });
  }

  update(screenWidth: number, screenHeight: number) {
    // Movement
    if (this.keys.ArrowLeft) this.x -= this.speed;
    if (this.keys.ArrowRight) this.x += this.speed;
    if (this.keys.ArrowUp) this.y -= this.speed;
    if (this.keys.ArrowDown) this.y += this.speed;

    // Keep inside bounds
    this.x = Math.max(0, Math.min(this.x, screenWidth - this.width));
    this.y = Math.max(0, Math.min(this.y, screenHeight - this.height));
  }
}
