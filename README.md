# Blackjack Front

A web-based Blackjack game built with PixiJS and TypeScript.

## Features

- 🎮 Interactive Blackjack gameplay
- 🎴 Full deck of 52 cards with visual card graphics
- 🤖 Dealer AI that follows standard Blackjack rules (hits until 17)
- 🎯 Automatic score calculation with proper Ace handling (1 or 11)
- 🏆 Blackjack detection and win/loss logic
- 🎨 Beautiful card graphics rendered with PixiJS

## Technologies

- **PixiJS** - 2D WebGL renderer for graphics
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The game will be available at `http://localhost:5173`

### Building

Build for production:

```bash
npm run build
```

The production files will be in the `dist` directory.

### Linting

Run the linter:

```bash
npm run lint
```

Auto-fix linting issues:

```bash
npm run lint -- --fix
```

## How to Play

1. You and the dealer are each dealt 2 cards
2. Click **Hit** to draw another card
3. Click **Stay** to end your turn and let the dealer play
4. The dealer will automatically hit until their score is 17 or higher
5. Win by having a higher score than the dealer without going over 21
6. Get **Blackjack** (21 with 2 cards) for an automatic win (unless dealer also has Blackjack)
7. Click **Restart** to start a new game

## Game Rules

- Face cards (J, Q, K) are worth 10
- Aces can be worth 1 or 11 (automatically chosen to avoid busting)
- Number cards are worth their face value
- Going over 21 results in a bust (automatic loss)
- Dealer must hit until reaching 17 or higher
- Blackjack (21 with 2 cards) beats any other 21

## Project Structure

```
blackjack-front/
├── src/
│   ├── main.ts           # Main game logic and PixiJS setup
│   ├── Card.ts           # Card class with rendering and value logic
│   ├── Deck.ts           # Deck class with shuffle and draw methods
│   └── DeckOfCardsBack.ts # Card back graphics
├── public/
│   └── cards/            # Card image assets
├── dist/                 # Production build output
└── package.json
```

## Scripts

- `npm start` - Start development server (alias for `npm run dev`)
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production (runs lint, TypeScript check, and Vite build)
- `npm run lint` - Run ESLint

## License

Private project

