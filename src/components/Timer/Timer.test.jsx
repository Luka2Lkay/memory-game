import { useState } from "react";
import { render, screen } from "@testing-library/react";
import Timer from "./Timer";
import { vi } from "vitest";

function MockTimer(props) {
  const [timer, setTimer] = useState(0);
  return <Timer {...props} time={timer} setTime={setTimer} />;
}

describe("Timer component", () => {
  it("should render the timer with initial time", () => {
    render(<MockTimer />);

    const timerElement = screen.getByText(/Time: 0s/i);
    expect(timerElement).toBeInTheDocument();
  });

  describe("with fake timers", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("should update the time every second when isActive is true", () => {
      const { rerender } = render(<MockTimer isActive={true} />);

      expect(screen.getByText(/Time: 0s/i)).toBeInTheDocument();

      vi.advanceTimersByTime(1000);
      rerender(<MockTimer isActive={true} />);
      expect(screen.getByText(/Time: 1s/i)).toBeInTheDocument();

      vi.advanceTimersByTime(2000);
      rerender(<MockTimer isActive={true} />);
      expect(screen.getByText(/Time: 3s/i)).toBeInTheDocument();
    });

    it("should not update the time when isActive is false", () => {
      const { rerender } = render(<MockTimer isActive={false} />);

      expect(screen.getByText(/Time: 0s/i)).toBeInTheDocument();

      vi.advanceTimersByTime(5000);
      rerender(<MockTimer isActive={false} />);
      expect(screen.getByText(/Time: 0s/i)).toBeInTheDocument();
    });
  });
});
