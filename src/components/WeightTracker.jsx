import { useEffect, useState } from "react";

export default function WeightTracker() {
  const [weight, setWeight] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("weight-history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  function saveWeight() {
    if (!weight) return;

    const entry = {
      date: new Date().toLocaleDateString(),
      value: Number(weight),
    };

    const updated = [...history, entry];
    setHistory(updated);
    localStorage.setItem("weight-history", JSON.stringify(updated));
    setWeight("");
  }

  return (
    <div
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "14px",
        padding: "16px",
        marginBottom: "20px",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>⚖️ Peso corporal (kg)</h3>

      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          type="number"
          step="0.1"
          placeholder="Ej: 58.3"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            background: "#000",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
          }}
        />

        <button
          onClick={saveWeight}
          style={{
            padding: "10px 14px",
            borderRadius: "10px",
            border: "1px solid var(--border)",
            background: "var(--accent)",
            color: "#000",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Guardar
        </button>
      </div>

      {history.length === 0 && (
        <p style={{ color: "var(--muted)", fontSize: "14px" }}>
          Añade tu peso cada 2 semanas para ver el progreso
        </p>
      )}

      {history.map((item, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "14px",
            marginBottom: "4px",
          }}
        >
          <span>{item.date}</span>
          <strong>{item.value} kg</strong>
        </div>
      ))}
    </div>
  );
}
