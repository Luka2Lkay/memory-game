import { useState } from "react";

const GridSelector = ({ onGridSelector }) => {
  const gridOptions = [
    { label: "4 X 3", value: { columns: 4, rows: 3 } },
    { label: "2 X 2", value: { columns: 2, rows: 2 } },
    { label: "3 X 2", value: { columns: 3, rows: 2 } },
    { label: "5 X 2", value: { columns: 5, rows: 2 } },
  ];

  const [selectedLabel, setSelectedLabel] = useState(gridOptions[0].label);

  const handleGridChange = (e) => {
    const newLabel = e.target.value;
    if (newLabel === selectedLabel) return;
    setSelectedLabel(newLabel);

    const selectedGrid = gridOptions.find(
      (option) => option.label === e.target.value
    );

    if (selectedGrid) {
      onGridSelector(selectedGrid.value);
    }
  };

  return (
    <div className="mt-4 mb-4 gap-2 flex flex-col items-center">
      <label htmlFor="grid-selector" className="font-bold">
        Select Grid Size:
      </label>
      <select
        id="grid-selector"
        className="font-bold"
        onChange={handleGridChange}
      >
        {gridOptions.map((option) => (
          <option
            key={option.label}
            value={option.label}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default GridSelector;
