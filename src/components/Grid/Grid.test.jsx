import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Grid from "./Grid";

describe("Grid Component", () => {
  let cards;

  beforeEach(() => {
    cards = [
      { id: 1, src: "image1.png", matched: false },
      { id: 2, src: "image2.png", matched: false },
      { id: 3, src: "image3.png", matched: false },
      { id: 4, src: "image4.png", matched: false },
    ];
  });

  it("should render the grid with the correct number of columns and rows", () => {
    render(<Grid cards={cards} columns={2} rows={2} />);

    const gridContainer = screen.getByTestId("grid-container");

    expect(gridContainer).toHaveStyle("grid-template-columns: repeat(2, 1fr)");
    expect(gridContainer).toHaveStyle("grid-template-rows: repeat(2, 1fr)");
  });

  it("should render the correct number of cards", () => {
    render(<Grid cards={cards} columns={4} rows={3} />);

    const cardElements = screen.getAllByRole("button");

    expect(cardElements.length).toBe(cards.length);
  });

  it("should render the grid with the correct props", () => {
    const handleSelection = vi.fn();

    render(
      <Grid
        cards={cards}
        handleSelection={handleSelection}
        firstCard={null}
        secondCard={null}
        disabled={false}
      />
    );

    const cardElements = screen.getAllByTestId("card-image");

    expect(cardElements[0]).toHaveAttribute("src", "image1.png");
    expect(cardElements[1]).toHaveAttribute("src", "image2.png");
    expect(cardElements[2]).toHaveAttribute("src", "image3.png");
    expect(cardElements[3]).toHaveAttribute("src", "image4.png");
  });
});
