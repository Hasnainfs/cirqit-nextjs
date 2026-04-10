const FEATURES = [
  {
    icon: "⚛",
    name: "Statevector Simulator",
    desc: "Custom NumPy backend supporting all 20+ quantum gates. Exact simulation up to ~25 qubits with full statevector access and Bloch sphere visualization.",
    chip: "numpy backend",
  },
  {
    icon: "⚡",
    name: "Clifford Stabilizer",
    desc: "Aaronson-Gottesman tableau algorithm. Simulate 1000+ qubit circuits in milliseconds. 80× faster than statevector for Clifford gate sets.",
    chip: "1000+ qubits",
  },
  {
    icon: "🔊",
    name: "Noise Models",
    desc: "6 quantum noise channels: Depolarizing, BitFlip, PhaseFlip, AmplitudeDamping, PhaseDamping, ThermalRelaxation. Exact Kraus operators.",
    chip: "6 channels",
  },
  {
    icon: "🧬",
    name: "VQC + Gradients",
    desc: "Parameterized circuits with parameter-shift rule gradients. Gradient descent and Adam optimizers. Hardware-efficient ansatze built-in.",
    chip: "parameter-shift rule",
  },
  {
    icon: "🛡",
    name: "Quantum Error Correction",
    desc: "4 QEC families: Repetition, Steane [[7,1,3]], Shor [[9,1,3]], Surface Code (d=3,5,7). Syndrome measurement and decoding included.",
    chip: "4 code families",
  },
  {
    icon: "🔖",
    name: "Job Tracking System",
    desc: "Every run_async() generates a unique Job ID (CRQ-YYYYMMDD-xxxxxxxx). Background thread execution and session-wide job registry.",
    chip: "async execution",
  },
  {
    icon: "🧮",
    name: "Tensor Network MPS",
    desc: "Matrix Product State simulator for 50–500 qubits with all gate types. SVD-based truncation with configurable bond dimension χ.",
    chip: "500+ qubits",
  },
  {
    icon: "⚙",
    name: "Circuit Optimizer",
    desc: "6 optimization passes with up to 90% depth reduction. Gate cancellation, rotation merging, peephole replacement.",
    chip: "90% depth reduction",
  },
  {
    icon: "📋",
    name: "QASM I/O",
    desc: "Full OpenQASM 2.0 import and export. Compatible with IBM Quantum and Qiskit. Load, optimize, and re-export any QASM circuit.",
    chip: "OpenQASM 2.0",
  },
];

export default function Features() {
  return (
    <section
      style={{ padding: "96px 80px" }}
      id="features"
      aria-labelledby="features-heading"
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
        Features
      </div>
      <h2
        id="features-heading"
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
        Everything quantum,
        <br />
        nothing extra.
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
        A complete toolkit built from scratch with noise models, variational
        circuits, error correction, and more.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 18,
          marginTop: 56,
        }}
      >
        {FEATURES.map(({ icon, name, desc, chip }) => (
          <article
            key={name}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: 28,
              transition: "all 0.22s",
              boxShadow: "var(--sh)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-3px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "var(--sh2)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "none";
              (e.currentTarget as HTMLElement).style.boxShadow = "var(--sh)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border)";
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: "rgba(37,99,235,.1)",
                border: "1px solid rgba(37,99,235,.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                marginBottom: 18,
              }}
            >
              {icon}
            </div>
            <h3
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: 17,
                fontWeight: 700,
                color: "var(--navy)",
                marginBottom: 8,
              }}
            >
              {name}
            </h3>
            <p
              style={{
                fontSize: 13.5,
                color: "var(--text2)",
                lineHeight: 1.7,
                fontWeight: 300,
              }}
            >
              {desc}
            </p>
            <span
              style={{
                display: "inline-block",
                marginTop: 14,
                fontFamily: "var(--font-dm-mono)",
                fontSize: 11,
                color: "var(--blue2)",
                background: "rgba(37,99,235,.08)",
                border: "1px solid rgba(37,99,235,.15)",
                padding: "3px 10px",
                borderRadius: 100,
              }}
            >
              {chip}
            </span>
          </article>
        ))}
      </div>

      <style>{`
        @media (max-width: 1100px) {
          div[style*="repeat(3,1fr)"] { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 640px) {
          div[style*="repeat(3,1fr)"] { grid-template-columns: 1fr !important; }
          section[id="features"] { padding: 64px 24px !important; }
        }
      `}</style>
    </section>
  );
}
