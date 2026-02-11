import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale);

export default function WeightChart({ data }) {
  if (!data || data.length < 2) return null;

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
      <h3 style={{ marginBottom: "10px" }}>📈 Evolución del peso</h3>

      <Line
        data={{
          labels: data.map((d) => d.date),
          datasets: [
            {
              data: data.map((d) => d.weight),
              borderColor: "#6cf2b2",
              backgroundColor: "transparent",
              tension: 0.3,
            },
          ],
        }}
        options={{
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: "#aaa" } },
            y: { ticks: { color: "#aaa" } },
          },
        }}
      />
    </div>
  );
}
