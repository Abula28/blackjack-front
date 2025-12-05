import { Assets, Sprite, Texture } from "pixi.js";

export type Suit = "♠" | "♥" | "♦" | "♣";
export type Rank =
  | "A"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "J"
  | "Q"
  | "K";

const suitToTxt = {
  "♠": "spades",
  "♥": "hearts",
  "♦": "diamonds",
  "♣": "clubs",
};

export class Card extends Sprite {
  rank: Rank;
  suit: Suit;

  private constructor(texture: Texture, rank: Rank, suit: Suit) {
    super(texture);
    this.rank = rank;
    this.suit = suit;
    this.scale = 3;
  }

  static async create(rank: Rank, suit: Suit): Promise<Card> {
    const suitTxt = suitToTxt[suit];
    const rankTxt =
      ["A", "J", "Q", "K"].includes(rank) || Number(rank) >= 10
        ? rank
        : `0${rank}`;

    const texture = await Assets.load(`/cards/card_${suitTxt}_${rankTxt}.png`);
    return new Card(texture, rank, suit);
  }

  getValue(): number | number[] {
    if (["J", "Q", "K"].includes(this.rank)) return 10;
    if (this.rank === "A") return [1, 11];
    return Number(this.rank);
  }

  getRank(): Rank {
    return this.rank;
  }
}
