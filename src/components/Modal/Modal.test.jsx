import { fireEvent, render, screen } from "@testing-library/react";
import Modal from "./Modal.jsx";
import { vi } from "vitest";

describe("Modal component", () => {
  let onClose;
  beforeEach(() => {
    onClose = vi.fn();
  });

  it("should render when isOpen is true", () => {
    render(<Modal isOpen={true} onClose={onClose} />);

    expect(screen.getByTestId("winner-modal")).toBeInTheDocument();
  });

  it("should not render when isOpen is false", () => {
    render(<Modal isOpen={false} onClose={onClose} />);

    expect(screen.queryByTestId("winner-modal")).toBe(null);
  });

  it("should contain the correct text content when isOpen is true", () => {
    render(<Modal isOpen={true} onClose={onClose} />);

    expect(screen.getByText("You won!")).toBeInTheDocument();
    expect(screen.getByText("Congratulations!")).toBeInTheDocument();
  });

  it("should trigger onClose when the Close button is clicked", () => {
    render(<Modal isOpen={true} onClose={onClose} />);
    const closeButton = screen.getByRole("button", { name: "Close" });
    fireEvent.click(closeButton);

    expect(onClose).toHaveBeenCalled();
  });

  it("should render children when isOpen is true", () => {
    const childText = "You're good!";
    render(
      <Modal isOpen={true} onClose={onClose}>
        <p>{childText}</p>
      </Modal>
    );

    expect(screen.getByText(childText)).toBeInTheDocument();
  });
});
