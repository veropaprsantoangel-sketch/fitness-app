export default function Dashboard({
  weightHistory,
  selectedWeek,
}) {

  // =============================
  // PESO PERDIDO
  // =============================

  const totalLost =
    weightHistory.length > 1
      ? (
          weightHistory[weightHistory.length - 1].weight -
          weightHistory[0].weight
        ).toFixed(1)
      : 0;

  // =============================
  // AGUA PROMEDIO
  // =============================

  const waterHistory =
    JSON.parse(localStorage.getItem("waterHistory")) || [];

  const averageWater =
    waterHistory.length > 0
      ? Math.round(
          waterHistory.reduce((acc, day) => acc + day.amount, 0) /
            waterHistory.length
        )
      : 0;

  // =============================
  // RECORDS TOTALES
  // =============================

  let totalRecords = 0;
  let bestLift = 0;
  let bestExercise = "";

  Object.keys(localStorage).forEach((key) => {
    if (key.startsWith("history-")) {
      const history = JSON.parse(localStorage.getItem(key));

      if (history && history.length > 1) {
        totalRecords += history.length - 1;

        const max = Math.max(...history.map((h) => h.kg));

        if (max > bestLift) {
          bestLift = max;
          bestExercise = key.replace("history-", "");
        }
      }
    }
  });

  return (
    <div
      style={{
        background: "#1e1e1e",
        padding: "20px",
        borderRadius: "16px",
        marginBottom: "30px"
      }}
    >
      <h2 style={{ marginBottom: "15px" }}>📊 Dashboard</h2>

      <div style={{ display: "grid", gap: "10px" }}>
        <div>📆 Semana actual: {selectedWeek.toUpperCase()}</div>

        <div>
          📉 Peso total: {totalLost} kg
        </div>

        <div>
          🏆 Récords totales: {totalRecords}
        </div>

        <div>
          🔥 Mejor ejercicio: {bestExercise || "—"} ({bestLift} kg)
        </div>

        <div>
          💧 Promedio agua: {averageWater} ml/día
        </div>
      </div>
    </div>
  );
}
