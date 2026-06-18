import { useState } from "react";

export default function QuizCard({ question, questionNumber, total, onAnswer }) {
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  // Match question state
  const [shuffledRights] = useState(() => {
    if (question.type !== "match") return [];
    const rights = [
      ...question.pairs.map((p) => p.right),
      ...(question.extraRightOptions || []),
    ];
    return rights.sort(() => Math.random() - 0.5);
  });
  const [matchSelections, setMatchSelections] = useState({});

  const isMatch = question.type === "match";
  const isMultiple = !!question.multiple;
  const correctArr = isMultiple ? question.correct : [question.correct];

  // ── Multiple choice handlers ──────────────────────────────────────
  function toggleOption(index) {
    if (submitted) return;
    if (isMultiple) {
      setSelected((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setSelected([index]);
    }
  }

  function getOptionClass(index) {
    if (!submitted) return selected.includes(index) ? "option selected" : "option";
    const isCorrect = correctArr.includes(index);
    const isChosen = selected.includes(index);
    if (isCorrect) return "option correct";
    if (isChosen && !isCorrect) return "option wrong";
    return "option";
  }

  const mcAnsweredCorrectly =
    submitted &&
    JSON.stringify([...selected].sort()) === JSON.stringify([...correctArr].sort());

  // ── Match handlers ────────────────────────────────────────────────
  function setMatch(leftIndex, rightValue) {
    setMatchSelections((prev) => ({ ...prev, [leftIndex]: rightValue }));
  }

  const allMatchesComplete =
    isMatch &&
    Object.keys(matchSelections).length === question.pairs.length &&
    Object.values(matchSelections).every((v) => v !== "");

  function isMatchPairCorrect(leftIndex) {
    return matchSelections[leftIndex] === question.pairs[leftIndex].right;
  }

  function allMatchesCorrect() {
    return question.pairs.every((_, i) => isMatchPairCorrect(i));
  }

  function getMatchRowClass(leftIndex) {
    if (!submitted) return "match-row";
    return isMatchPairCorrect(leftIndex) ? "match-row match-row-correct" : "match-row match-row-wrong";
  }

  // ── Shared submit / next ──────────────────────────────────────────
  function handleSubmit() {
    if (isMatch ? !allMatchesComplete : selected.length === 0) return;
    setSubmitted(true);
  }

  function handleNext() {
    if (isMatch) {
      onAnswer(allMatchesCorrect());
    } else {
      onAnswer(isMultiple ? selected : selected[0]);
    }
  }

  // ── Render ────────────────────────────────────────────────────────
  return (
    <div className="quiz-card">
      {question.image && (
        <img src={question.image} className="question-image" alt="Ilustración" />
      )}
      <p className="question-text" style={{ whiteSpace: "pre-line" }}>
        {question.text}
        {isMultiple && <span className="multiple-hint"> (Elige {correctArr.length})</span>}
        {isMatch && <span className="multiple-hint"> (Une cada elemento)</span>}
      </p>

      {isMatch ? (
        <div className="match-table">
          {question.pairs.map((pair, i) => (
            <div key={i} className={getMatchRowClass(i)}>
              <span className="match-left">{pair.left}</span>
              <select
                className="match-select"
                value={matchSelections[i] ?? ""}
                onChange={(e) => setMatch(i, e.target.value)}
                disabled={submitted}
              >
                <option value="">— Seleccionar —</option>
                {shuffledRights.map((right, j) => (
                  <option key={j} value={right}>{right}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      ) : (
        <ul className="options-list">
          {question.options.map((opt, i) => (
            <li key={i}>
              <button
                className={getOptionClass(i)}
                onClick={() => toggleOption(i)}
                disabled={submitted}
              >
                <span className="option-letter">{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}

      {submitted && (
        <div className={`feedback ${(isMatch ? allMatchesCorrect() : mcAnsweredCorrectly) ? "feedback-correct" : "feedback-wrong"}`}>
          {isMatch ? (
            allMatchesCorrect()
              ? "¡Correcto!"
              : (
                <>
                  Incorrecto. Respuestas correctas:
                  <ul style={{ marginTop: 6, paddingLeft: 18 }}>
                    {question.pairs.map((pair, i) => (
                      <li key={i} style={{ marginBottom: 2 }}>
                        <strong>{pair.left}</strong> → {pair.right}
                      </li>
                    ))}
                  </ul>
                </>
              )
          ) : (
            mcAnsweredCorrectly
              ? "¡Correcto!"
              : `Incorrecto. La respuesta correcta es: ${correctArr.map((i) => question.options[i]).join(" y ")}`
          )}
          {question.imageAfterSubmit && (
            <img src={question.imageAfterSubmit} className="feedback-explain-image" alt="Respuesta ilustrada" />
          )}
          {question.explain && (
            <p className="feedback-explain">{question.explain}</p>
          )}
        </div>
      )}

      <div className="card-actions">
        {!submitted ? (
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={isMatch ? !allMatchesComplete : selected.length === 0}
          >
            Confirmar
          </button>
        ) : (
          <button className="btn-primary" onClick={handleNext}>
            {questionNumber === total ? "Ver resultados" : "Siguiente →"}
          </button>
        )}
      </div>
    </div>
  );
}
