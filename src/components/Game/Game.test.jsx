import { render, screen, waitFor, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Game from "./Game";
import { expect, it } from "vitest";

describe("Game component", () => {
  let cards, cardContainers;

  const mockShuffledCards = [
    { id: "1", src: "./images/card1.jpg", matched: true },
    { id: "2", src: "./images/card2.jpg", matched: false },
    { id: "3", src: "./images/card3.jpg", matched: false },
    { id: "4", src: "./images/card4.jpg", matched: false },
  ];

  beforeEach(() => {
    render(<Game initialCards={mockShuffledCards} />);

    cards = screen.queryAllByTestId("card-button");
    cardContainers = screen.queryAllByTestId("card-container");
  });

  afterEach(() => {
    cleanup();
  });

  it("should render the game board", () => {
    expect(screen.getByText("Memory Game")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "New Game" })
    ).toBeInTheDocument();
    expect(screen.queryAllByTestId("card-container").length).toBeGreaterThan(0);
  });

  it("should flip a card when clicked", async () => {
    const card = cards[0];
    const cardContainer = cardContainers[0];

    await userEvent.click(card);

    await waitFor(() => {
      expect(cardContainer).toHaveAttribute("data-flipped", "true");
    });
  });

  it("should match two cards and keep them flipped", async () => {
    const card1 = cards[1];
    const card2 = cards[2];
    const cardContainer1 = cardContainers[1];
    const cardContainer2 = cardContainers[2];

    await userEvent.click(card1);
    await userEvent.click(card2);

    await waitFor(() => {
      expect(cardContainer1).toHaveAttribute("data-flipped", "true");
      expect(cardContainer2).toHaveAttribute("data-flipped", "true");
    });
  });

  it("should not flip more than two cards at a time", async () => {
    const card1 = cards[1];
    const card2 = cards[2];
    const card3 = cards[3];

    const cardContainer1 = cardContainers[1];
    const cardContainer2 = cardContainers[2];
    const cardContainer3 = cardContainers[3];

    await userEvent.click(card1);
    await userEvent.click(card2);

    await userEvent.click(card3);

    await waitFor(
      () => {
        expect(cardContainer1).toHaveAttribute("data-flipped", "true");
        expect(cardContainer2).toHaveAttribute("data-flipped", "true");
      },
      { timeout: 1500 }
    );

    expect(cardContainer3).toHaveAttribute("data-flipped", "false");
  });

  it("should flip unmatched cards back after a delay", async () => {
    const card1 = cards[1];
    const card2 = cards[2];
    const cardContainer1 = cardContainers[1];
    const cardContainer2 = cardContainers[2];

    await userEvent.click(card1);
    await userEvent.click(card2);

    await waitFor(() => {
      expect(cardContainer1).toHaveAttribute("data-flipped", "true");
      expect(cardContainer2).toHaveAttribute("data-flipped", "true");
    });

    await waitFor(
      () => {
        expect(cardContainer1).toHaveAttribute("data-flipped", "false");
        expect(cardContainer2).toHaveAttribute("data-flipped", "false");
      },
      { timeout: 1500 }
    );
  });

  it("should reset the game when the New Game button is clicked", async () => {
    const newGameButton = screen.getByRole("button", { name: "New Game" });

    const cardsBeforeReset = screen.queryAllByTestId("card-container");
    const cardImagesBeforeReset = cardsBeforeReset.map(
      (card) => card.querySelector("img").src
    );

    await userEvent.click(newGameButton);

    const cardsAfterReset = screen.queryAllByTestId("card-container");
    const cardImagesAfterReset = cardsAfterReset.map(
      (card) => card.querySelector("img").src
    );

    expect(cardImagesAfterReset).not.toEqual(cardImagesBeforeReset);
  });

  it("should show the winner modal when all cards are matched", async () => {
    for (let i = 0; i < cards.length; i += 2) {
      const card1 = cards[i];
      const card2 = cards[i + 1];

      await userEvent.click(card1);
      await userEvent.click(card2);
    }

    await waitFor(() => {
      expect(screen.getByTestId("modal-container")).toBeInTheDocument();
    });
  });

  it("should not allow flipping a matched card", async () => {
    const matchedCard = cards[0];
    const matchedCardContainer = cardContainers[0];

    await userEvent.click(matchedCard);

    await waitFor(() => {
      expect(matchedCardContainer).toHaveAttribute("data-flipped", "true");
    });

    await waitFor(
      () => {
        expect(matchedCardContainer).toHaveAttribute("data-flipped", "true");
      },
      { timeout: 1500 }
    );
  });

  it("should reset the timer when a new game is started", async () => {
    const card = cards[0];
    const timerElement = screen.getByText(/Time:/);

    await userEvent.click(card);

    await waitFor(
      () => {
        const initialTime = parseInt(timerElement.textContent.split(": ")[1]);
        expect(initialTime).toBeGreaterThan(0);
      },
      { timeout: 2000 }
    );

    const newGameButton = screen.getByRole("button", { name: "New Game" });
    await userEvent.click(newGameButton);

    await waitFor(() => {
      const newTimerElement = screen.getByText(/Time:/);
      const newTime = parseInt(newTimerElement.textContent.split(": ")[1]);
      expect(newTime).toBe(0);
    });
  });

  it("should start the timer wthe first time a card is flipped", async () => {
    const timerElement = screen.getByText(/Time:/);
    const initialTime = parseInt(timerElement.textContent.split(": ")[1]);

    expect(initialTime).toBe(0);

    const card = cards[0];
    await userEvent.click(card);

    await waitFor(
      () => {
        const updatedTimerElement = screen.getByText(/Time:/);
        const updatedTime = parseInt(
          updatedTimerElement.textContent.split(": ")[1]
        );
        expect(updatedTime).toBeGreaterThan(0);
      },
      { timeout: 2000 }
    );
  });

  it("should not start the timer if no cards are flipped", () => {
    const timerElement = screen.getByText(/Time:/);
    const initialTime = parseInt(timerElement.textContent.split(": ")[1]);

    expect(initialTime).toBe(0);
  });

  it("should set the timer to 0 when the grid changes", async () => {
    const timerElement = screen.getByText(/Time:/);
    const gridSelector = screen.getByLabelText("Select Grid Size:");
    await userEvent.selectOptions(gridSelector, "2 X 2");

    const newCards = screen.queryAllByTestId("card-button");
    const card = newCards[0];
    await userEvent.click(card);

    await waitFor(
      () => {
        const newTime = parseInt(timerElement.textContent.split(": ")[1]);
        expect(newTime).toBeGreaterThan(0);
      },
      { timeout: 2000 }
    );

    await userEvent.selectOptions(gridSelector, "4 X 3");

    await waitFor(
      () => {
        const newTime = parseInt(timerElement.textContent.split(": ")[1]);
        expect(newTime).toBe(0);
      },
      { timeout: 2000 }
    );
  });

  it("should increment the number of flips when a card is flipped", async () => {
    const flipsElement = screen.getByTestId("number-of-flips");
    const initialFlips = parseInt(flipsElement.textContent);
    expect(initialFlips).toBe(0);

    const card = cards[0];
    await userEvent.click(card);

    await waitFor(() => {
      const updatedFlips = parseInt(flipsElement.textContent);
      expect(updatedFlips).toBe(initialFlips + 1);
    });
  });

  it("should reset the number of flips when the grid is changed", async () => {
    const flipsElement = screen.getByTestId("number-of-flips");
    const initialFlips = parseInt(flipsElement.textContent);
    expect(initialFlips).toBe(0);

    const gridSelector = screen.getByLabelText("Select Grid Size:");
    await userEvent.selectOptions(gridSelector, "2 X 2");

    const newCards = screen.queryAllByTestId("card-button");
    const card = newCards[0];
    await userEvent.click(card);

    await waitFor(() => {
      const updatedFlips = parseInt(flipsElement.textContent);
      expect(updatedFlips).toBeGreaterThan(0);
    });

    await userEvent.selectOptions(gridSelector, "4 X 3");

    await waitFor(() => {
      const resetFlips = parseInt(flipsElement.textContent);
      expect(resetFlips).toBe(0);
    });
  });

  it("should not increment the number of flips when a matched card is clicked", async () => {
    const flipsElement = screen.getByTestId("number-of-flips");
    const initialFlips = parseInt(flipsElement.textContent);
    expect(initialFlips).toBe(0);

    const matchedCard = cards[0];
    await userEvent.click(matchedCard);

    const updatedFlips = parseInt(flipsElement.textContent);
    expect(updatedFlips).toBe(1);

    await userEvent.click(matchedCard);

    expect(updatedFlips).toBe(1);

  });
});