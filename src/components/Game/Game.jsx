import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import cardImages from "./card_images.json";
import Winner_Modal from "../Modal/Modal";
import GridSelector from "../GridSelector/GridSelector";
import Grid from "../Grid/Grid";
import Timer from "../Timer/Timer";
import Flips from "../Flips/Flips";

export default function Game({ initialCards }) {
  const [shuffledCards, setShuffledCards] = useState(
    initialCards || shuffleCards
  );
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [countMatched, setCountMatched] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newGameVisibility, setNewGameVisibility] = useState("hidden");
  const [columns, setColumns] = useState(4);
  const [rows, setRows] = useState(3);
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [numberOfFlips, setNumberOfFlips] = useState(0)

  function handleGridSelector({ columns, rows }) {
    setColumns(columns);
    setRows(rows);
    setShuffledCards(shuffleCards(columns, rows));
    setNewGameVisibility("hidden");
    reset();
    setTimer(0);
    setIsActive(false);
    setCountMatched(0);
    setNumberOfFlips(0)
  }

  function shuffleCards(columns = 4, rows = 3) {
    const totalCards = columns * rows;
    const pairs = Math.floor(totalCards / 2);
    const selectedImages = cardImages.slice(0, pairs);
    return [...selectedImages, ...selectedImages]
      .slice(0, totalCards)
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: uuidv4() }));
  }

  const handleSelection = (card) => {
    firstCard ? setSecondCard(card) : setFirstCard(card);
    setNewGameVisibility("");
    setNumberOfFlips(numberOfFlips + 1)
  };

  useEffect(() => {
    if (firstCard) {
      setIsActive(true);
    }

    if (firstCard && secondCard) {
      setDisabled(true);
      if (firstCard.src === secondCard.src) {
        setShuffledCards((prevShuffledCards) => {
          return prevShuffledCards.map((card) => {
            if (firstCard.src === card.src) {
              setCountMatched(countMatched + 1);
              return { ...card, matched: true };
            } else {
              return card;
            }
          });
        });
        win();
        reset();
      } else {
        setTimeout(() => reset(), 1000);
      }
    }
  }, [firstCard, secondCard]);

  const handleNewGame = () => {
    setShuffledCards(shuffleCards(columns, rows));
    setCountMatched(0);
    reset();
    setTimer(0);
    setCountMatched(0);
    setIsActive(false);
    setNewGameVisibility("hidden");
    setNumberOfFlips(0)
  };

  const reset = () => {
    setFirstCard(null);
    setSecondCard(null);
    setDisabled(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const openModal = () => setIsModalOpen(true);

  const win = () => {
    const totalCards = columns * rows;
    const pairs = Math.floor(totalCards / 2);
    if (countMatched === pairs - 1) {
      setIsActive(false);
      openModal();
    }
  };

  return (
    <div className="justify-items-center">
      <h1 className="text-3xl font-bold font-mono">Memory Game</h1>
      <Timer isActive={isActive} time={timer} setTime={setTimer} />
      <Flips numberOfFlips={numberOfFlips} />
      <GridSelector onGridSelector={handleGridSelector} />
      <button
        onClick={handleNewGame}
        className={`bg-blue-500 ${newGameVisibility} hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 cursor-pointer`}
      >
        New Game
      </button>

      <h2 data-testid="modal-container">
        {isModalOpen ? (
          <Winner_Modal isOpen={isModalOpen} onClose={closeModal}>
            <p>
              Took{" "}
              <span className="text-lg font-semibold">
                {timer >= 60
                  ? `${Math.floor(timer / 60)}min : ${timer % 60}`
                  : `${timer}`}
                {"s "}
              </span>
              <br />
              and
              <br />
              <span className="font-semibold">
                {numberOfFlips} flips {" "}
              </span>
              to finish!
            </p>
          </Winner_Modal>
        ) : (
          ""
        )}
      </h2>

      <Grid
        cards={shuffledCards}
        handleSelection={handleSelection}
        firstCard={firstCard}
        secondCard={secondCard}
        disabled={disabled}
        columns={columns}
        rows={rows}
      />
    </div>
  );
}
