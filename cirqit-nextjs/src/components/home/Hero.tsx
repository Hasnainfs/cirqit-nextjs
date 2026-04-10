"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyInstall = async () => {
    await navigator.clipboard.writeText("pip install cirqit");
    setCopied(true);
    toast.success("Copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "100px 80px 80px",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(160deg,#fff 0%,#f0f4ff 50%,#e8eeff 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.35,
          backgroundImage:
            "radial-gradient(circle,#94a3b8 1px,transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "5%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          zIndex: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle,rgba(37,99,235,.08) 0%,transparent 70%)",
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 700 }}>
        {/* Badge */}
        <div
          className="animate-fade-up"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "var(--font-dm-mono)",
            fontSize: 12,
            color: "var(--blue2)",
            background: "rgba(37,99,235,0.08)",
            border: "1px solid rgba(37,99,235,0.2)",
            padding: "6px 14px",
            borderRadius: 100,
            marginBottom: 28,
          }}
        >
          <span
            className="animate-blink"
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--blue2)",
              display: "inline-block",
            }}
          />
          v0.1.0 — Now on PyPI
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up-1"
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "clamp(44px,6vw,80px)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-2.5px",
            color: "var(--navy)",
            marginBottom: 24,
          }}
        >
          Quantum circuits,
          <br />
          <span
            style={{
              background: "linear-gradient(135deg,var(--blue2),var(--teal))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            pure Python.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-up-2"
          style={{
            fontSize: 18,
            color: "var(--text2)",
            fontWeight: 300,
            lineHeight: 1.75,
            maxWidth: 540,
            marginBottom: 40,
          }}
        >
          CirQit is a professional quantum circuit simulator built on NumPy. Six
          backends, zero heavy dependencies — from 2-qubit Bell states to
          1000-qubit stabilizer circuits.
        </p>

        {/* CTA buttons */}
        <div
          className="animate-fade-up-3"
          style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
        >
          <Link href="/docs" style={primaryBtn}>
            Get Started →
          </Link>
          <Link href="/blog" style={secondaryBtn}>
            Read the Blog
          </Link>
          <button onClick={copyInstall} style={secondaryBtn}>
            {copied ? "✓ Copied!" : "📋 Copy Install"}
          </button>
        </div>
      </div>

      {/* Code window */}
      <div
        className="animate-fade-up-4"
        style={{
          position: "absolute",
          right: 80,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 1,
          background: "var(--code)",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow:
            "0 4px 24px rgba(15,23,42,.12),0 1px 3px rgba(15,23,42,.06),0 0 0 1px rgba(255,255,255,.06)",
          maxWidth: 440,
          width: 440,
        }}
      >
        {/* Window chrome */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            padding: "12px 18px",
            borderBottom: "1px solid rgba(255,255,255,.06)",
            background: "rgba(255,255,255,.03)",
          }}
        >
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div
              key={c}
              style={{ width: 10, height: 10, borderRadius: "50%", background: c }}
            />
          ))}
          <span
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: 11,
              color: "#4a5568",
              marginLeft: 6,
            }}
          >
            bell_state.py
          </span>
        </div>
        {/* Code */}
        <div
          style={{
            padding: "22px 24px",
            fontFamily: "var(--font-dm-mono)",
            fontSize: 13,
            lineHeight: 1.85,
          }}
        >
          <span style={{ color: "#c678dd" }}>from</span>{" "}
          <span style={{ color: "#61dafb" }}>cirqit</span>{" "}
          <span style={{ color: "#c678dd" }}>import</span> QuantumCircuit
          <br />
          <br />
          <span style={{ color: "#4a5568" }}># Create Bell state</span>
          <br />
          <span style={{ color: "#61dafb" }}>qc</span> = QuantumCircuit(
          <span style={{ color: "#d19a66" }}>2</span>, name=
          <span style={{ color: "#98c379" }}>&quot;bell&quot;</span>)<br />
          <span style={{ color: "#61dafb" }}>qc</span>.h(
          <span style={{ color: "#d19a66" }}>0</span>).cnot(
          <span style={{ color: "#d19a66" }}>0</span>,
          <span style={{ color: "#d19a66" }}>1</span>).measure_all()
          <br />
          <br />
          <span style={{ color: "#61dafb" }}>job</span> = qc.run_async(shots=
          <span style={{ color: "#d19a66" }}>1024</span>)<br />
          <span style={{ color: "#c678dd" }}>print</span>(job.job_id)
          <br />
          <span style={{ color: "#c678dd" }}>print</span>(job.result())
          <br />
          <br />
          <span style={{ color: "#98c379" }}>► CRQ-20260403-b8399c40</span>
          <br />
          <span style={{ color: "#98c379" }}>
            ► &#123;&apos;00&apos;: 511, &apos;11&apos;: 513&#125;
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          section > div:last-child { display: none !important; }
          section { padding: 120px 40px 80px !important; }
        }
        @media (max-width: 768px) {
          section { padding: 100px 24px 60px !important; }
        }
      `}</style>
    </section>
  );
}

const primaryBtn: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans)",
  fontWeight: 600,
  fontSize: 15,
  color: "#fff",
  background: "var(--blue2)",
  padding: "13px 28px",
  borderRadius: 12,
  border: "none",
  cursor: "pointer",
  textDecoration: "none",
  display: "inline-block",
  transition: "all 0.2s",
};

const secondaryBtn: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans)",
  fontWeight: 500,
  fontSize: 15,
  color: "var(--blue2)",
  background: "transparent",
  padding: "13px 28px",
  borderRadius: 12,
  border: "1.5px solid var(--blue3)",
  cursor: "pointer",
  textDecoration: "none",
  display: "inline-block",
  transition: "all 0.2s",
};
