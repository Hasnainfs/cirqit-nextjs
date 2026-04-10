"use client";

const DEFAULT_ITEMS = [
  { text: "v0.1.0 — CirQit now on PyPI", cls: "" },
  { text: "pip install cirqit", cls: "ti-gold" },
  { text: "6 backends · 20+ gates · 1000+ qubits", cls: "" },
  {
    text: "QEC codes: Steane [[7,1,3]] · Shor [[9,1,3]] · Surface Code",
    cls: "",
  },
  { text: "Now with VQC + parameter-shift gradients", cls: "ti-live" },
  { text: "OpenQASM 2.0 import/export · IBM Quantum compatible", cls: "" },
  { text: "Zero heavy dependencies — pure NumPy", cls: "ti-gold" },
];

export default function Ticker() {
  const content = Array(4).fill(DEFAULT_ITEMS).flat();

  return (
    <div
      style={{
        background: "var(--navy)",
        overflow: "hidden",
        whiteSpace: "nowrap",
        fontFamily: "var(--font-dm-mono)",
        fontSize: 12,
        position: "fixed",
        top: 60,
        left: 0,
        right: 0,
        zIndex: 899,
        borderBottom: "2px solid var(--blue2)",
        height: 34,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="ticker-track">
        {content.map((item, i) => (
          <span key={i} style={{ display: "inline-block", marginRight: 60 }}>
            <span
              style={{
                color:
                  item.cls === "ti-live"
                    ? "var(--teal2)"
                    : item.cls === "ti-gold"
                    ? "var(--gold2)"
                    : "#94a3b8",
              }}
            >
              {item.cls === "ti-live" && (
                <span style={{ marginRight: 5 }}>●</span>
              )}
              {item.text}
            </span>
            <span style={{ color: "#334155", margin: "0 8px" }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
