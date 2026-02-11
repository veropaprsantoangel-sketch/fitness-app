export default function DaySelector({ onSelect }) {
  const days = [
    "Lower Body",
    "Pull",
    "Push",
    "Full Body A",
    "Full Body B",
  ];

  return (
    <div style={{ marginTop: "16px" }}>
      {days.map((day) => (
        <button
          key={day}
          onClick={() => onSelect(day)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "8px",
            background: "var(--card)",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          {day}
        </button>
      ))}
    </div>
  );
}
