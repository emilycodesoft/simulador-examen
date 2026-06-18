export default function ModuleSelector({ modules, onSelect, hasProgress, onResumeProgress, onClearProgress, onViewHistory }) {
  return (
    <div className="app">
      <div className="selector-header">
        <h1 className="selector-title">Simulador CCNA</h1>
        <p className="selector-subtitle">Elige el módulo que deseas practicar</p>
        <button className="btn-secondary" onClick={onViewHistory} style={{ marginTop: "1rem" }}>
          📊 Ver mi Historial
        </button>
      </div>

      {hasProgress && (
        <div style={{ background: "#312e81", padding: "1.5rem", borderRadius: "12px", marginBottom: "2rem", textAlign: "center", maxWidth: "600px", margin: "0 auto 2rem auto" }}>
          <h3 style={{ color: "#c7d2fe", margin: "0 0 1rem 0" }}>Tienes un examen en curso pausado</h3>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={onResumeProgress}>Continuar Examen</button>
            <button className="btn-secondary" style={{ borderColor: "#ef4444", color: "#ef4444" }} onClick={onClearProgress}>Descartar Progreso</button>
          </div>
        </div>
      )}

      <div className="module-grid">
        {modules.map((mod) => (
          <button
            key={mod.id}
            className="module-card"
            style={{ "--accent": mod.accentColor }}
            onClick={() => onSelect(mod)}
          >
            <span className="module-badge" style={{ color: mod.accentColor, borderColor: mod.accentColor }}>
              {mod.title}
            </span>
            <h2 className="module-card-title">{mod.subtitle}</h2>
            <p className="module-card-desc">{mod.description}</p>
            <span className="module-card-count">
              {mod.questions.length} preguntas
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
