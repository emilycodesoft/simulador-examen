export default function Results({ questions, answers, onRestart, onChangeModule }) {
  const correct = answers.filter((a) => a.isCorrect).length;
  const total = questions.length;
  const percentage = Math.round((correct / total) * 100);

  function getScoreMessage(pct) {
    if (pct >= 90) return { msg: "¡Excelente! Estás listo para el examen.", color: "#22c55e" };
    if (pct >= 70) return { msg: "Bien, pero repasa algunos temas.", color: "#f59e0b" };
    return { msg: "Necesitas repasar más. ¡Tú puedes!", color: "#ef4444" };
  }

  const { msg, color } = getScoreMessage(percentage);

  return (
    <div className="app">
      <div className="results-container">
        <h1>Resultados</h1>

        <div className="score-circle" style={{ borderColor: color }}>
          <span className="score-percent" style={{ color }}>{percentage}%</span>
          <span className="score-fraction">{correct}/{total} correctas</span>
        </div>

        <p className="score-message" style={{ color }}>{msg}</p>

        <details className="review-section">
          <summary>Revisar respuestas</summary>
          <ul className="review-list">
            {questions.map((q, i) => {
              const answer = answers[i];
              const isMatchQ = q.type === "match";
              const correctArr = isMatchQ ? null : (q.multiple ? q.correct : [q.correct]);
              return (
                <li key={q.id} className={`review-item ${answer.isCorrect ? "review-correct" : "review-wrong"}`}>
                  <p className="review-question">{i + 1}. {q.text}</p>
                  <p className="review-answer">
                    {isMatchQ ? (
                      <>
                        Respuestas correctas:{" "}
                        {q.pairs.map((p) => `${p.left} → ${p.right}`).join(" | ")}
                      </>
                    ) : (
                      <>Respuesta correcta: <strong>{correctArr.map((ci) => q.options[ci]).join(" y ")}</strong></>
                    )}
                  </p>
                  {!answer.isCorrect && !isMatchQ && (
                    <p className="review-selected">
                      Tu respuesta: {
                        Array.isArray(answer.selected)
                          ? answer.selected.map((si) => q.options[si]).join(" y ")
                          : q.options[answer.selected]
                      }
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </details>

        <div className="results-actions">
          <button className="btn-secondary" onClick={onChangeModule}>
            Cambiar módulo
          </button>
          <button className="btn-primary" onClick={onRestart}>
            Reintentar
          </button>
        </div>
      </div>
    </div>
  );
}
