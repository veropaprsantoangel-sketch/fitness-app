import { useState } from "react";
import workouts from "./data/workouts";
import WaterTracker from "./components/WaterTracker";
import WeightChart from "./components/WeightChart";
import Dashboard from "./components/Dashboard";
import "./styles/dark.css";

export default function App() {
  const [selectedWeek, setSelectedWeek] = useState("week1");
  const [selectedDay, setSelectedDay] = useState(null);

  // =============================
  // HISTORIAL DE PESO
  // =============================

  const [weightHistory, setWeightHistory] = useState(() => {
    const saved = localStorage.getItem("weightHistory");
    return saved ? JSON.parse(saved) : [];
  });

  const [currentWeight, setCurrentWeight] = useState("");

  function saveWeight() {
    if (!currentWeight) return;

    const newEntry = {
      week: selectedWeek,
      weight: parseFloat(currentWeight),
      date: new Date().toLocaleDateString()
    };

    const updatedHistory = [...weightHistory, newEntry];

    setWeightHistory(updatedHistory);
    localStorage.setItem("weightHistory", JSON.stringify(updatedHistory));

    setCurrentWeight("");
  }

  // =============================
  // FORMATEAR NOMBRE DE IMAGEN
  // =============================

  function formatImageName(name) {
    return name
      .toLowerCase()
      .replace(/\(.*?\)/g, "")
      .replace(/[^a-z0-9 ]/g, "")
      .trim()
      .replaceAll(" ", "-");
  }

  const weeks = Object.keys(workouts);
  const currentWeekData = workouts[selectedWeek];
  const days = currentWeekData ? Object.keys(currentWeekData) : [];

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>
        8 Week Fat Loss Challenge
      </h1>

      {/* =============================
          DASHBOARD
      ============================= */}

      <Dashboard
        weightHistory={weightHistory}
        selectedWeek={selectedWeek}
      />

      {/* =============================
          PESO CORPORAL
      ============================= */}

      <div style={{ marginBottom: "30px" }}>
        <h2>Peso corporal (kg)</h2>

        <input
          type="number"
          value={currentWeight}
          onChange={(e) => setCurrentWeight(e.target.value)}
          placeholder="Introduce tu peso"
          style={{
            padding: "8px",
            borderRadius: "6px",
            marginRight: "10px"
          }}
        />

        <button onClick={saveWeight}>
          Guardar
        </button>

        {weightHistory.length > 1 && (
          <p style={{ marginTop: "10px" }}>
            Diferencia última medición:{" "}
            {(
              weightHistory[weightHistory.length - 1].weight -
              weightHistory[weightHistory.length - 2].weight
            ).toFixed(1)} kg
          </p>
        )}

        <WeightChart data={weightHistory} />
      </div>

      {/* =============================
          AGUA
      ============================= */}

      <WaterTracker />

      {/* =============================
          SELECTOR DE SEMANAS
      ============================= */}

      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
        {weeks.map((week) => (
          <button
            key={week}
            onClick={() => {
              setSelectedWeek(week);
              setSelectedDay(null);
            }}
            style={{
              padding: "8px 14px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              background:
                selectedWeek === week ? "#4ade80" : "#1e1e1e",
              color:
                selectedWeek === week ? "#000" : "#fff"
            }}
          >
            {week.toUpperCase()}
          </button>
        ))}
      </div>

      {/* =============================
          LISTA DE DÍAS
      ============================= */}

      {!selectedDay && (
        <div>
          <h2>Días de entrenamiento</h2>

          {days.map((day) => (
            <div
              key={day}
              onClick={() => setSelectedDay(day)}
              style={{
                background: "#1e1e1e",
                padding: "14px",
                marginBottom: "12px",
                borderRadius: "12px",
                cursor: "pointer",
                textAlign: "center"
              }}
            >
              {day}
            </div>
          ))}
        </div>
      )}

      {/* =============================
          EJERCICIOS
      ============================= */}

      {selectedDay &&
        currentWeekData &&
        currentWeekData[selectedDay] && (
          <div>
            <button
              onClick={() => setSelectedDay(null)}
              style={{
                marginBottom: "20px",
                background: "#333",
                color: "white",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer"
              }}
            >
              ← Volver
            </button>

            <h2>{selectedDay}</h2>

            {currentWeekData[selectedDay].map((exercise, index) => (
              <div
                key={index}
                style={{
                  background: "#1e1e1e",
                  padding: "16px",
                  marginBottom: "16px",
                  borderRadius: "12px"
                }}
              >
                <h3>{exercise.name}</h3>
                <p>Sets: {exercise.sets}</p>
                <p>Reps: {exercise.reps}</p>

                <img
                  src={`/exercises/${formatImageName(exercise.name)}.jpg`}
                  alt={exercise.name}
                  style={{
                    width: "150px",
                    marginTop: "10px",
                    borderRadius: "8px",
                    objectFit: "contain"
                  }}
                />

                {!exercise.bodyweight && (
                  <KgTracker exerciseName={exercise.name} />
                )}
              </div>
            ))}
          </div>
        )}
    </div>
  );
}

/* =============================
   KG TRACKER CON RÉCORD
============================= */

function KgTracker({ exerciseName }) {
  const storageKey = `history-${exerciseName}`;

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [currentKg, setCurrentKg] = useState("");

  const maxKg = history.length
    ? Math.max(...history.map((entry) => entry.kg))
    : 0;

  function saveKg() {
    if (!currentKg) return;

    const newEntry = {
      kg: parseFloat(currentKg),
      date: new Date().toLocaleDateString()
    };

    const updatedHistory = [...history, newEntry];

    setHistory(updatedHistory);
    localStorage.setItem(storageKey, JSON.stringify(updatedHistory));

    setCurrentKg("");
  }

  const improvement =
    history.length > 0 && currentKg
      ? parseFloat(currentKg) - maxKg
      : 0;

  return (
    <div style={{ marginTop: "12px" }}>
      <input
        type="number"
        placeholder="Kg usados"
        value={currentKg}
        onChange={(e) => setCurrentKg(e.target.value)}
        style={{
          padding: "6px",
          borderRadius: "6px",
          border: "1px solid #444",
          background: "#000",
          color: "#fff",
          marginRight: "8px"
        }}
      />

      <button onClick={saveKg}>
        Guardar
      </button>

      {history.length > 0 && (
        <div style={{ marginTop: "8px", fontSize: "14px" }}>
          <div>Récord: {maxKg} kg</div>

          {currentKg && improvement > 0 && (
            <div style={{ color: "#4ade80" }}>
              +{improvement.toFixed(1)} kg 🔥
            </div>
          )}

          {currentKg && improvement < 0 && (
            <div style={{ color: "#f87171" }}>
              {improvement.toFixed(1)} kg
            </div>
          )}
        </div>
      )}
    </div>
  );
}
