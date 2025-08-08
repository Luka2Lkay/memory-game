import { render, screen } from "@testing-library/react";
import { beforeEach, expect, vi } from "vitest";
import App from "./App.jsx";

vi.mock("../Game/Game.jsx", () => {
  return {
    default: () => {
      return <div data-testid="mock-game-component">Mock Game Component</div>;
    },
  };
});

describe("App component", () => {
  beforeEach(() => {
    render(<App />);
  });

  it("should render the Game component", () => {
    const gameElement = screen.getByTestId("mock-game-component");
    expect(gameElement).toBeInTheDocument();
  });

  it("should render the Game component only once", () => {
    const gameElements = screen.getAllByTestId("mock-game-component");
    expect(gameElements.length).toBe(1);
  });
});
