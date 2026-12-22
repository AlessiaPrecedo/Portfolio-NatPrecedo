import useTrivia from "./hooks/useTrivia";
import "./Trivia.scss";

const Trivia = () => {
  const {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    selectedAnswer,
    score,
    isFinished,
    selectAnswer,
    nextQuestion,
    restartTrivia,
  } = useTrivia();

  if (isFinished) {
    return (
      <section className="trivia">
        <div className="trivia__result">
          <span>FIN DEL JUEGO</span>
          <h2>¡Terminaste!</h2>
          <p>
            Tu puntaje fue de {score} / {totalQuestions}.
          </p>

          <button onClick={restartTrivia}>Volver a jugar</button>
        </div>
      </section>
    );
  }

  return (
    <section className="trivia">
      <div className="trivia__container">
        <header className="trivia__header">
          <span>TRIVIA DE NAT</span>
          <span>
            {currentQuestionIndex + 1} / {totalQuestions}
          </span>
        </header>

        <div className="trivia__progress">
          <div
            style={{
              width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%`,
            }}
          />
        </div>

        <h2>{currentQuestion.question}</h2>

        <div className="trivia__options">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = currentQuestion.correctAnswer === index;

            let className = "";

            if (selectedAnswer !== null) {
              if (isCorrect) className = "correct";
              else if (isSelected) className = "incorrect";
            }

            return (
              <button
                key={index}
                className={className}
                onClick={() => selectAnswer(index)}
                disabled={selectedAnswer !== null}
              >
                {option}
              </button>
            );
          })}
        </div>

        {selectedAnswer !== null && (
          <button className="trivia__next" onClick={nextQuestion}>
            {currentQuestionIndex === totalQuestions - 1
              ? "Ver resultado"
              : "Siguiente pregunta"}
          </button>
        )}
      </div>
    </section>
  );
};

export default Trivia;
