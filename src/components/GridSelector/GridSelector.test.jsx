import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, it, vi } from "vitest";
import GridSelector from "./GridSelector";

describe("GridSelector component", () => {
  let mockOnGridSelector;
  beforeEach(() => {
    mockOnGridSelector = vi.fn();
    render(<GridSelector onGridSelector={mockOnGridSelector} />);
  });

  it("should render the grid selector with the correct options", () => {
    const selectElement = screen.getByLabelText("Select Grid Size:");
    expect(selectElement).toBeInTheDocument();

    const options = screen.getAllByRole("option");
    expect(options.length).toBe(4);
    expect(options[0]).toHaveTextContent("4 X 3");
    expect(options[1]).toHaveTextContent("2 X 2");
    expect(options[2]).toHaveTextContent("3 X 2");
    expect(options[3]).toHaveTextContent("5 X 2");
  });

  it("should call onGridSelector with the correct value when an option is selected", async () => {
    const selectElement = screen.getByLabelText("Select Grid Size:");
    await userEvent.selectOptions(selectElement, "2 X 2");

    expect(mockOnGridSelector).toHaveBeenCalledWith({ columns: 2, rows: 2 });
  });

  it("should not call onGridSelector when the same option is selected again", async () => {
    const selectElement = screen.getByLabelText("Select Grid Size:");
    await userEvent.selectOptions(selectElement, "2 X 2");
    await userEvent.selectOptions(selectElement, "2 X 2");

    expect(mockOnGridSelector).toHaveBeenCalledTimes(1);
  });

  it("should have 4 x 3 as a default grid", async () => {
    const selectElement = screen.getByLabelText("Select Grid Size:");

    expect(selectElement.value).toBe("4 X 3");
  });

  it("should update the selected label when a new option is selected", async () => {
    const selectElement = screen.getByLabelText("Select Grid Size:");

    expect(selectElement.value).toBe("4 X 3");

    await userEvent.selectOptions(selectElement, "2 X 2");

    expect(selectElement.value).toBe("2 X 2");
  });

  it("should have unique and valid grid option values", () => {
    const gridOptions = [
      { label: "4 X 3", value: { columns: 4, rows: 3 } },
      { label: "2 X 2", value: { columns: 2, rows: 2 } },
      { label: "3 X 2", value: { columns: 3, rows: 2 } },
      { label: "5 X 2", value: { columns: 5, rows: 2 } },
    ];

    const values = new Set();

    gridOptions.forEach((option) => {
      const key = `${option.value.columns}x${option.value.rows}`;
      expect(values.has(key)).toBe(false);
      values.add(key);

      expect(option.value.columns).toBeGreaterThan(0);
      expect(option.value.rows).toBeGreaterThan(0);
    });
  });
});
