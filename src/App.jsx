import { useState, useEffect } from "react";
import { modules } from "./data/modules";
import ModuleSelector from "./components/ModuleSelector";
import QuizCard from "./components/QuizCard";
import Results from "./components/Results";
import History from "./components/History";
import "./App.css";

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function App() {
  const [selectedModule, setSelectedModule] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const [showHistory, setShowHistory] = useState(false);
  const [hasProgress, setHasProgress] = useState(
    () => !!localStorage.getItem("simulador_inprogress")
  );

  // Auto-guardado del progreso en curso
  useEffect(() => {
    if (selectedModule && !finished) {
      localStorage.setItem("simulador_inprogress", JSON.stringify({
        moduleId: selectedModule.id,
        quizQuestions,
        currentIndex,
        answers
      }));
      setHasProgress(true);
    }
  }, [selectedModule, quizQuestions, currentIndex, answers, finished]);

  function handleSelectModule(mod) {
    setSelectedModule(mod);
    setQuizQuestions(shuffle(mod.questions));
    setCurrentIndex(0);
    setAnswers([]);
    setFinished(false);
  }

  function handleResumeProgress() {
    const saved = localStorage.getItem("simulador_inprogress");
    if (saved) {
      const parsed = JSON.parse(saved);
      const mod = modules.find((m) => m.id === parsed.moduleId);
      if (mod) {
        setSelectedModule(mod);
        setQuizQuestions(parsed.quizQuestions);
        setCurrentIndex(parsed.currentIndex);
        setAnswers(parsed.answers);
        setFinished(false);
      } else {
        handleClearProgress();
      }
    }
  }

  function handleClearProgress() {
    localStorage.removeItem("simulador_inprogress");
    setHasProgress(false);
  }

  function handleAnswer(selected) {
    const current = quizQuestions[currentIndex];
    const isCorrect = current.type === "match"
      ? selected
      : current.multiple
        ? JSON.stringify([...selected].sort()) === JSON.stringify([...current.correct].sort())
        : selected === current.correct;

    const newAnswers = [
      ...answers,
      { questionId: current.id, selected, isCorrect },
    ];
    setAnswers(newAnswers);

    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setFinished(true);
      handleClearProgress(); // Limpiar progreso activo

      // Guardar en el historial de forma persistente
      const correctCount = newAnswers.filter((a) => a.isCorrect).length;
      const total = quizQuestions.length;
      const percentage = Math.round((correctCount / total) * 100);

      const history = JSON.parse(localStorage.getItem("simulador_history") || "[]");
      history.push({
        date: new Date().toISOString(),
        moduleId: selectedModule.id,
        moduleTitle: selectedModule.title,
        correct: correctCount,
        total,
        percentage
      });
      localStorage.setItem("simulador_history", JSON.stringify(history));
    }
  }

  function handleRestart() {
    setQuizQuestions(shuffle(selectedModule.questions));
    setCurrentIndex(0);
    setAnswers([]);
    setFinished(false);
  }

  function handleChangeModule() {
    setSelectedModule(null);
    setQuizQuestions([]);
    setCurrentIndex(0);
    setAnswers([]);
    setFinished(false);
    setShowHistory(false);
  }

  if (showHistory) {
    return <History onBack={() => setShowHistory(false)} />;
  }

  if (!selectedModule) {
    return (
      <ModuleSelector 
        modules={modules} 
        onSelect={handleSelectModule}
        hasProgress={hasProgress}
        onResumeProgress={handleResumeProgress}
        onClearProgress={handleClearProgress}
        onViewHistory={() => setShowHistory(true)}
      />
    );
  }

  if (finished) {
    return (
      <Results
        questions={quizQuestions}
        answers={answers}
        onRestart={handleRestart}
        onChangeModule={handleChangeModule}
      />
    );
  }

  const current = quizQuestions[currentIndex];

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-left">
          <button className="btn-back" onClick={handleChangeModule} title="Cambiar módulo">
            ← Módulos
          </button>
          <h1 style={{ color: selectedModule.accentColor }}>
            {selectedModule.title} — {selectedModule.subtitle}
          </h1>
        </div>
        <span className="progress-label">
          Pregunta {currentIndex + 1} de {quizQuestions.length}
        </span>
      </header>

      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{
            width: `${(currentIndex / quizQuestions.length) * 100}%`,
            background: `linear-gradient(90deg, ${selectedModule.accentColor}, #818cf8)`,
          }}
        />
      </div>

      <QuizCard
        key={current.id}
        question={current}
        questionNumber={currentIndex + 1}
        total={quizQuestions.length}
        onAnswer={handleAnswer}
      />
    </div>
  );
}
