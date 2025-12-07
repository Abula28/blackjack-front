import { initDevtools } from "@pixi/devtools";
import { Application, Container, Text } from "pixi.js";
import { DeckOfCardsBack } from "./DeckOfCardsBack";
import { Card } from "./Card";
import { Deck } from "./Deck";

(async () => {
  const app = new Application();
  initDevtools({ app });
  window.__PIXI_DEVTOOLS__ = { app };

  const hitBtn = document.getElementById("hitBtn");
  const stayBtn = document.getElementById("stayBtn");
  const restartBtn = document.getElementById("restartBtn");

  await app.init({ background: "#1099bb", resizeTo: window });
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  const deckOfCards = new DeckOfCardsBack(10);
  await deckOfCards.preload();
  deckOfCards.renderCards().forEach((e) => app.stage.addChild(e));

  const deck = new Deck();
  await deck.reset();
  deck.shuffle();

  const playerContainer = new Container();
  const dealerContainer = new Container();

  app.stage.addChild(dealerContainer);
  app.stage.addChild(playerContainer);

  const playerCards = [deck.draw(), deck.draw()];
  const dealerCards = [deck.draw(), deck.draw()];

  let isStay = false;
  const animatedCards = new WeakSet<Card>();

  const animateCard = (
    card: Card,
    targetX: number,
    targetY: number,
    delay: number = 0
  ) => {
    const startY = -400;

    card.position.set(targetX, startY);
    card.scale.set(0);
    card.alpha = 0;

    setTimeout(() => {
      const duration = 400;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        card.position.y = startY + (targetY - startY) * eased;
        card.scale.set(3 * eased);
        card.alpha = eased;

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      animate();
    }, delay);
  };

  hitBtn?.addEventListener("click", () => {
    if (isStay) return;
    playerCards.push(deck.draw());
    drawPlayerCards();
  });

  stayBtn?.addEventListener("click", () => {
    if (isStay) return;
    isStay = true;
    drawDealerCards();
    handleDealerTurn();
  });

  restartBtn?.addEventListener("click", () => window.location.reload());

  playerContainer.position.set(
    app.screen.width / 2,
    app.screen.height / 2 + 200
  );
  dealerContainer.position.set(
    app.screen.width / 2,
    app.screen.height / 2 - 200
  );

  drawPlayerCards();
  drawDealerCards();

  if (checkBlackjack(playerCards)) {
    const dealerBJ = checkBlackjack(dealerCards);

    isStay = true;
    drawDealerCards();

    if (dealerBJ) showResult("Draw! Both have Blackjack.", "yellow");
    else showResult("Blackjack! You win!", "green");
    return;
  }

  function drawDealerCards() {
    dealerContainer.removeChildren();

    const cardSpacing = 150;
    const numCards = isStay ? dealerCards.length : 2;
    const totalWidth = (numCards - 1) * cardSpacing;
    const startX = -totalWidth / 2;

    if (!isStay) {
      const [firstCard] = dealerCards;
      dealerContainer.addChild(firstCard);
      firstCard.anchor.set(0.5, 0.5);
      firstCard.position.set(startX, 0);

      const back = deckOfCards.getOneCard();
      back.anchor.set(0.5, 0.5);
      back.position.set(startX + cardSpacing, 0);
      dealerContainer.addChild(back);
    } else {
      dealerCards.forEach((card, i) => {
        dealerContainer.addChild(card);
        card.anchor.set(0.5, 0.5);
        card.position.set(startX + i * cardSpacing, 0);
      });
    }

    const scoreText = new Text({
      text: calculateScore(
        isStay ? dealerCards : dealerCards.slice(0, 1),
      ).toString(),
      style: { fill: "white", fontSize: 28 },
    });
    scoreText.position.set(-scoreText.width / 2, -180);
    dealerContainer.addChild(scoreText);


  }

  function drawPlayerCards() {
    playerContainer.removeChildren();

    const cardSpacing = 150;
    const totalWidth = (playerCards.length - 1) * cardSpacing;
    const startX = -totalWidth / 2;

    playerCards.forEach((card, i) => {
      playerContainer.addChild(card);
      const targetX = startX + i * cardSpacing;

      card.anchor.set(0.5, 0.5);

      if (!animatedCards.has(card)) {
        animatedCards.add(card);
        animateCard(card, targetX, 0, i * 100);
      } else {
        card.position.set(targetX, 0);
        card.scale.set(3);
        card.alpha = 1;
      }
    });

    const score = calculateScore(playerCards);
    const scoreText = new Text({
      text: score.toString(),
      style: { fill: "white", fontSize: 28 },
    });
    scoreText.position.set(-scoreText.width / 2, 120);
    playerContainer.addChild(scoreText);



    if (checkBlackjack(playerCards) && !checkBlackjack(dealerCards)) {
      showResult("Blackjack! You win!", "green");
      isStay = true;
      drawDealerCards();
      return;
    }

    if (score > 21) {
      showResult("Game Over! You busted.", "red");
      isStay = true;
      drawDealerCards();
      return;
    }
  }

  function handleDealerTurn() {
    let dealerScore = calculateScore(dealerCards);
    const playerScore = calculateScore(playerCards);

    if (checkBlackjack(dealerCards)) {
      return showResult("dealer Wins with Blackjack!", "red");
    }

    while (dealerScore <= 17) {
      dealerCards.push(deck.draw());
      dealerScore = calculateScore(dealerCards);
      drawDealerCards();

      if (dealerScore > 21) {
        return showResult("You Win! dealer busted.", "green");
      }
    }

    if (dealerScore > playerScore && dealerScore <= 21) {
      return showResult("dealer Wins!", "red");
    } else if (dealerScore === playerScore) {
      return showResult("Draw!", "yellow");
    } else {
      return showResult("You Win!", "green");
    }
  }

  function calculateScore(cards: Card[]) {
    let score = 0;
    let aces = 0;

    for (const card of cards) {
      const value = card.getValue();

      if (Array.isArray(value)) {
        aces++;
        score += 11;
      } else {
        score += value;
      }
    }

    while (score > 21 && aces > 0) {
      score -= 10;
      aces--;
    }

    return score;
  }

  function checkBlackjack(cards: Card[]) {
    return cards.length === 2 && calculateScore(cards) === 21;
  }

  function showResult(text: string, color: string) {
    const winText = new Text({
      text,
      style: { fill: color, fontSize: 36 },
    });
    winText.position.set(
      app.screen.width / 2 - winText.width / 2,
      app.screen.height / 2 - winText.height / 2,
    );
    app.stage.addChild(winText);

    if (restartBtn) restartBtn.style.display = "block";
    if (hitBtn) hitBtn.style.display = "none";
    if (stayBtn) stayBtn.style.display = "none";
  }
})();
