const STATS = [
  { n: "6", label: "Simulation Backends" },
  { n: "20+", label: "Quantum Gates" },
  { n: "1000+", label: "Max Qubits (Clifford)" },
  { n: "4", label: "QEC Code Families" },
  { n: "0", label: "Heavy Dependencies" },
];

export default function StatsBar() {
  return (
    <div
      style={{
        background: "var(--navy)",
        padding: "36px 80px",
        display: "grid",
        gridTemplateColumns: "repeat(5,1fr)",
      }}
    >
      {STATS.map(({ n, label }, i) => (
        <div
          key={i}
          style={{
            textAlign: "center",
            padding: "0 20px",
            borderRight:
              i < STATS.length - 1
                ? "1px solid rgba(255,255,255,0.08)"
                : "none",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: 38,
              fontWeight: 800,
              color: "#fff",
            }}
          >
            {n}
          </div>
          <div
            style={{ fontSize: 13, color: "#64748b", marginTop: 4, fontWeight: 300 }}
          >
            {label}
          </div>
        </div>
      ))}
      <style>{`
        @media (max-width: 768px) {
          div[style*="repeat(5"] {
            grid-template-columns: repeat(2, 1fr) !important;
            padding: 24px !important;
            gap: 20px;
          }
        }
      `}</style>
    </div>
  );
}
