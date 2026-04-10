const BACKENDS = [
  {
    n: "01",
    name: "Statevector",
    desc: "Exact simulation via unitary matrix operations. Full statevector access.",
    limit: "~25 qubits · All gates · Exact",
  },
  {
    n: "02",
    name: "Clifford Stabilizer",
    desc: "Binary tableau algorithm. O(n²) per gate. 80× faster than statevector.",
    limit: "1000+ qubits · Clifford gates · Fast",
  },
  {
    n: "03",
    name: "Density Matrix",
    desc: "Mixed state simulation. Exact Kraus noise. Purity, entropy, concurrence.",
    limit: "~15 qubits · All gates · Mixed states",
  },
  {
    n: "04",
    name: "Tensor Network MPS",
    desc: "Matrix Product States with configurable bond dimension χ. SVD truncation.",
    limit: "500+ qubits · All gates · Low entanglement",
  },
  {
    n: "05",
    name: "VQC",
    desc: "Parameterized circuits with exact parameter-shift gradients. Adam optimizer.",
    limit: "~20 qubits · Param. gates · Optimization",
  },
  {
    n: "06",
    name: "QEC Codes",
    desc: "Logical qubit encoding. Steane, Shor, Surface Code. Syndrome circuits.",
    limit: "Any size · Clifford · Fault-tolerant",
  },
];

export default function Backends() {
  return (
    <section
      style={{ padding: "96px 80px", background: "var(--bg2)" }}
      aria-labelledby="backends-heading"
    >
      <div
        style={{
          fontFamily: "var(--font-dm-mono)",
          fontSize: 11,
          color: "var(--blue2)",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        Backends
      </div>
      <h2
        id="backends-heading"
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(28px,3.5vw,46px)",
          fontWeight: 800,
          letterSpacing: "-1.5px",
          color: "var(--navy)",
          marginBottom: 14,
          lineHeight: 1.1,
        }}
      >
        Right tool, right circuit.
      </h2>
      <p
        style={{
          fontSize: 17,
          color: "var(--text2)",
          fontWeight: 300,
          maxWidth: 540,
          lineHeight: 1.75,
        }}
      >
        Six backends covering every quantum computing regime.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: 16,
          marginTop: 52,
        }}
      >
        {BACKENDS.map(({ n, name, desc, limit }) => (
          <div
            key={n}
            style={{
              background: "#fff",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "24px 28px",
              display: "flex",
              gap: 18,
              transition: "all 0.22s",
              boxShadow: "var(--sh)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--blue3)";
              (e.currentTarget as HTMLElement).style.boxShadow = "var(--sh2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border)";
              (e.currentTarget as HTMLElement).style.boxShadow = "var(--sh)";
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: 11,
                color: "var(--blue2)",
                background: "rgba(37,99,235,.1)",
                border: "1px solid rgba(37,99,235,.15)",
                width: 32,
                height: 32,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontWeight: 500,
              }}
            >
              {n}
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "var(--navy)",
                  marginBottom: 5,
                }}
              >
                {name}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "var(--text2)",
                  lineHeight: 1.65,
                  fontWeight: 300,
                }}
              >
                {desc}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: 11,
                  color: "var(--teal)",
                  marginTop: 8,
                }}
              >
                {limit}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > div[style*="repeat(2,1fr)"] {
            grid-template-columns: 1fr !important;
          }
          section[style*="96px 80px"] { padding: 64px 24px !important; }
        }
      `}</style>
    </section>
  );
}
