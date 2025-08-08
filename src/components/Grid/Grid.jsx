import Card from "../Card/Card";

const Grid = ({
  cards = [],
  handleSelection,
  firstCard,
  secondCard,
  disabled,
  columns = 4,
  rows = 3,
}) => {
  return (
    <div
      className="grid gap-2 mb-2"
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        maxWidth: "100%",
      }}
      data-testid="grid-container"
    >
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          handleSelection={handleSelection}
          flipped={card === firstCard || card === secondCard || card.matched}
          disabled={disabled}
        />
      ))}
    </div>
  );
};

export default Grid;
