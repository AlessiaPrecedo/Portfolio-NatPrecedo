import { useState } from "react";
import "./Puzzle.scss";

const createBoard = () => {
  const board = [1, 2, 3, 4, 5, 6, 7, 8, null];

  // Mezclamos mediante movimientos válidos para conservar la solución.
  for (let i = 0; i < 100; i++) {
    const emptyIndex = board.indexOf(null);
    const neighbors = [
      emptyIndex - 3,
      emptyIndex + 3,
      ...(emptyIndex % 3 !== 0 ? [emptyIndex - 1] : []),
      ...(emptyIndex % 3 !== 2 ? [emptyIndex + 1] : []),
    ].filter((index) => index >= 0 && index < 9);

    const randomIndex = neighbors[Math.floor(Math.random() * neighbors.length)];

    [board[emptyIndex], board[randomIndex]] = [
      board[randomIndex],
      board[emptyIndex],
    ];
  }

  return board;
};

const Puzzle = () => {
  const [board, setBoard] = useState(createBoard);

  const isFinished = board.every(
    (number, index) => number === (index === 8 ? null : index + 1),
  );

  const moveTile = (index) => {
    const emptyIndex = board.indexOf(null);

    const isAdjacent =
      Math.abs(index - emptyIndex) === 3 ||
      (Math.floor(index / 3) === Math.floor(emptyIndex / 3) &&
        Math.abs(index - emptyIndex) === 1);

    if (!isAdjacent || isFinished) return;

    const newBoard = [...board];
    [newBoard[index], newBoard[emptyIndex]] = [
      newBoard[emptyIndex],
      newBoard[index],
    ];

    setBoard(newBoard);
  };

  return (
    <section className="puzzle">
      <div className="puzzle__content">
        <span className="puzzle__label">DESAFÍO Nº 002</span>

        <h2>Ordená el caos.</h2>

        <p>
          Deslizá las piezas hasta conseguir el orden correcto. Parece fácil,
          ¿no?
        </p>

        <div className="puzzle__board">
          {board.map((number, index) => (
            <button
              key={index}
              className={`puzzle__tile ${
                number === null ? "puzzle__tile--empty" : ""
              }`}
              onClick={() => moveTile(index)}
              disabled={number === null || isFinished}
            >
              {number}
            </button>
          ))}
        </div>

        {isFinished && (
          <p className="puzzle__success">¡Lo lograste! Sobreviviste al caos.</p>
        )}

        <button
          className="puzzle__restart"
          onClick={() => setBoard(createBoard())}
        >
          Mezclar nuevamente
        </button>
      </div>
    </section>
  );
};

export default Puzzle;
