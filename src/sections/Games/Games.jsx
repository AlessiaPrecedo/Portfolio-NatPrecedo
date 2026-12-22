import { useState } from "react";
import Trivia from "../../features/trivia/Trivia";
import Puzzle from "../../features/puzzle/Puzzle";
import "./Games.scss";

const games = [
  {
    id: "trivia",
    number: "01",
    title: "¿Cuánto conocés a Nat?",
    description: "Poné a prueba cuánto sabés sobre mí.",
    label: "TRIVIA",
  },
  {
    id: "puzzle",
    number: "02",
    title: "Desarmá el caos",
    description: "Ordená las piezas y resolvé el rompecabezas.",
    label: "PUZZLE",
  },
];

const Games = () => {
  const [activeGame, setActiveGame] = useState(null);

  return (
    <section className="games" id="juegos">
      {!activeGame ? (
        <>
          <header className="games__header">
            <span>BIENVENIDO AL CAOS</span>
            <h2>
              Un poco de juego,
              <span> mucho entretenimiento.</span>
            </h2>
            <p>
              Si llegaste hasta acá, mínimo te ganaste el derecho a perder un
              poco de tiempo.
            </p>
          </header>

          <div className="games__grid">
            {games.map((game) => (
              <article className="game-card" key={game.id}>
                <span className="game-card__number">{game.number}</span>
                <span className="game-card__label">{game.label}</span>
                <h3>{game.title}</h3>
                <p>{game.description}</p>

                <button onClick={() => setActiveGame(game.id)}>
                  Jugar ahora ↗
                </button>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="games__active">
          <button className="games__back" onClick={() => setActiveGame(null)}>
            ← Volver a los juegos
          </button>

          {activeGame === "trivia" && <Trivia />}
          {activeGame === "puzzle" && <Puzzle />}
        </div>
      )}
    </section>
  );
};

export default Games;
