import { Card, Rank, Suit } from "./Card";

export class Deck {
  cards: Card[] = [];

  constructor() {
    this.reset();
    this.shuffle();
  }

  async reset() {
    const suits: Suit[] = ["♠", "♥", "♦", "♣"];
    const ranks: Rank[] = [
      "A",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "J",
      "Q",
      "K",
    ];

    this.cards = [];

    for (const suit of suits) {
      for (const rank of ranks) {
        this.cards.push(await Card.create(rank, suit));
      }
    }
  }

  shuffle() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  draw(): Card {
    return this.cards.pop()!;
  }
}
