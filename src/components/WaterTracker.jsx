import { useState } from "react";

export default function WaterTracker() {
  const today = new Date().toLocaleDateString();

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("waterHistory");
    return saved ? JSON.parse(saved) : [];
  });

  const todayEntry = history.find((entry) => entry.date === today);

  const todayAmount = todayEntry ? todayEntry.amount : 0;

  function addWater(amount) {
    let updatedHistory;

    if (todayEntry) {
      updatedHistory = history.map((entry) =>
        entry.date === today
          ? { ...entry, amount: entry.amount + amount }
          : entry
      );
    } else {
      updatedHistory = [...history, { date: today, amount }];
    }

    setHistory(updatedHistory);
    localStorage.setItem("waterHistory", JSON.stringify(updatedHistory));
  }

  return (
    <div
      style={{
        background: "#1e1e1e",
        padding: "16px",
        borderRadius: "12px",
        marginBottom: "20px"
      }}
    >
      <h3>💧 Agua hoy</h3>

      <p>{todayAmount} ml</p>

      <button onClick={() => addWater(250)}>+250 ml</button>
      <button onClick={() => addWater(500)} style={{ marginLeft: "10px" }}>
        +500 ml
      </button>
    </div>
  );
}
