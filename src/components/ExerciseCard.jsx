import { useState, useEffect } from "react";

export default function ExerciseCard({ exercise }) {
  const storageKey = `kg-${exercise.name}`;
  const [kg, setKg] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setKg(saved);
  }, [storageKey]);

  function handleChange(e) {
    setKg(e.target.value);
    localStorage.setItem(storageKey, e.target.value);
  }

  return (
  <div
    style={{
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: "14px",
      padding: "14px",
      marginBottom: "14px",
    }}
  >
    {image && (
      <div
        style={{
          width: "100%",
          height: "180px",
          background: "#000",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "10px",
        }}
      >
        <img
          src={image}
          alt={exercise.name}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
    )}

    <h3 style={{ margin: "0 0 8px 0", fontSize: "16px" }}>
      {exercise.name}
    </h3>

    <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
      <span
        style={{
          padding: "4px 8px",
          borderRadius: "999px",
          background: "#111",
          border: "1px solid var(--border)",
          fontSize: "12px",
        }}
      >
        Sets: {exercise.sets}
      </span>

      <span
        style={{
          padding: "4px 8px",
          borderRadius: "999px",
          background: "#111",
          border: "1px solid var(--border)",
          fontSize: "12px",
        }}
      >
        Reps: {exercise.reps}
      </span>
    </div>

    {!exercise.bodyweight && (
      <input
        type="number"
        placeholder="kg"
        value={kg}
        onChange={handleChange}
        style={{
          width: "100%",
          padding: "10px",
          background: "#000",
          color: "var(--text)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          fontSize: "14px",
        }}
      />
    )}
  </div>
);
}