import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import Card from "./Card";

describe("Card component", () => {
  let card, handleSelection;

  beforeEach(() => {
    card = { id: 1, src: "./images/test_image.jpeg" };
    handleSelection = vi.fn();
  });

  it("should find the clickable cards", () => {
    render(
      <Card
        card={card}
        handleSelection={handleSelection}
        disabled={false}
        flipped={false}
      />
    );

    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("should call the handleSelection function when the enabled card has been clicked", () => {
    render(
      <Card
        card={card}
        handleSelection={handleSelection}
        flipped={false}
        disabled={false}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(handleSelection).toBeCalledWith(card);
  });

  it("should not trigger the handleSelection function when the disabled card has been clicked", () => {
    render(
      <Card
        card={card}
        handleSelection={handleSelection}
        flipped={false}
        disabled={true}
      />
    );

    fireEvent.click(screen.getByRole("button"));

    expect(handleSelection).not.toHaveBeenCalled();

    const cardParentDiv = screen.getByRole("button").parentElement;
    const cardFlips = cardParentDiv.classList.contains(
      "transform rotate-y-180"
    );

    expect(cardFlips).toBe(false);
  });
});
