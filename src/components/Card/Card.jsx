function Card({ card, handleSelection, flipped, disabled }) {
  const handleClick = () => {
    if (!disabled) {
      return handleSelection(card);
    }
  };

  return (
    <div className="h-32" key={card.id}>
      <div
        data-testid="card-container"
        data-flipped={flipped}
        className={`${
          flipped ? "transform rotate-y-180" : ""
        } w-40 h-32 overflow-hidden transition-transform duration-500`}
      >
        <img
          data-testid="card-image"
          className={`${
            flipped ? "transform rotate-y-0" : "transform rotate-y-90 absolute"
          } w-full h-full object-cover`}
          src={card.src}
          alt={card.name}
        />
        <div
          onClick={handleClick}
          data-testid="card-button"
          role="button"
          className="w-full h-full object-cover bg-orange-500 transition-transform duration-500 transition-delay-200"
        ></div>
      </div>
    </div>
  );
}

export default Card;
