export default function WeekSelector({ currentWeek, onChange }) {
  const weeks = Array.from({ length: 8 }, (_, i) => i + 1);

  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        overflowX: "auto",
        marginBottom: "16px",
      }}
    >
      {weeks.map((week) => (
        <button
          key={week}
          onClick={() => onChange(week)}
          style={{
            minWidth: "60px",
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background:
              currentWeek === week ? "var(--accent)" : "var(--card)",
            color: currentWeek === week ? "#000" : "var(--text)",
            cursor: "pointer",
          }}
        >
          W{week}
        </button>
      ))}
    </div>
  );
}
