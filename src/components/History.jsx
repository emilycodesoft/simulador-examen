export default function History({ onBack }) {
  const history = JSON.parse(localStorage.getItem("simulador_history") || "[]");

  return (
    <div className="app">
      <div className="selector-header">
        <h1 className="selector-title">Historial de Exámenes</h1>
        <p className="selector-subtitle">Tus resultados anteriores (guardados localmente)</p>
        <button className="btn-secondary" onClick={onBack} style={{ marginTop: "1.5rem" }}>
          ← Volver a Inicio
        </button>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "1rem" }}>
        {history.length === 0 ? (
          <p style={{ textAlign: "center", color: "#64748b", background: "#1e1e2f", padding: "2rem", borderRadius: "12px" }}>
            No hay registros en el historial todavía. ¡Finaliza un examen para verlo aquí!
          </p>
        ) : (
          [...history].reverse().map((record, index) => {
            let color = "#ef4444";
            if (record.percentage >= 90) color = "#22c55e";
            else if (record.percentage >= 70) color = "#f59e0b";

            return (
              <div 
                key={index} 
                className="module-card" 
                style={{ 
                  marginBottom: "1rem", 
                  cursor: "default", 
                  borderLeft: `6px solid ${color}`,
                  transform: "none", // Prevent hover scaling from module-card style
                  padding: "1.5rem"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                  <span style={{ color: "#c7d2fe", fontWeight: "bold", fontSize: "1.1rem" }}>{record.moduleTitle}</span>
                  <span style={{ fontSize: "0.9rem", color: "#94a3b8" }}>
                    {new Date(record.date).toLocaleDateString()} a las {new Date(record.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
                  <span style={{ fontSize: "1.8rem", fontWeight: "bold", color }}>{record.percentage}%</span>
                  <span style={{ color: "#cbd5e1" }}>{record.correct} / {record.total} correctas</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
