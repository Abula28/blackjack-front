import { Assets, Sprite, Texture } from "pixi.js";

export class DeckOfCardsBack {
  num: number;
  texture: Texture | null = null;

  constructor(num: number) {
    this.num = num;
  }

  async preload() {
    this.texture = await Assets.load("/cards/card_back.png");
  }

  renderCards() {
    if (!this.texture) throw new Error("Call preload() before renderCards()");

    const cards = [];
    for (let i = 0; i < this.num; i++) {
      const sprite = new Sprite(this.texture);
      sprite.position.set(50 - i * 2, 10);
      sprite.scale.set(3);
      cards.push(sprite);
    }

    return cards;
  }

  getOneCard() {
    if (!this.texture) throw new Error("Call preload() before getOneCards()");

    const sprite = new Sprite(this.texture);
    sprite.scale.set(3);
    return sprite;
  }
}
