import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About — CirQit Quantum Simulator",
  description:
    "Learn about CirQit — the open-source Python quantum circuit simulator built on NumPy with zero heavy dependencies.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <div
        style={{
          maxWidth: 800,
          margin: "0 auto",
          padding: "60px 48px 80px",
          minHeight: "calc(100vh - 94px)",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: 40,
            fontWeight: 800,
            color: "var(--navy)",
            letterSpacing: "-1.5px",
            marginBottom: 16,
          }}
        >
          About CirQit
        </h1>

        <p style={bodyText}>
          CirQit is a free, open-source Python library for professional quantum
          circuit simulation. We believe quantum computing education should be
          accessible to everyone — from students learning their first qubit to
          researchers building fault-tolerant algorithms.
        </p>

        <p style={bodyText}>
          Built entirely on NumPy with zero heavy dependencies, CirQit provides
          six simulation backends, 20+ quantum gates, noise models, variational
          circuits, quantum error correction codes, and a full job tracking
          system — all installable with a single{" "}
          <code style={inlineCode}>pip install cirqit</code> command.
        </p>

        <Heading>Our Mission</Heading>
        <p style={bodyText}>
          To make quantum computing simulation accessible, educational, and
          production-ready for the global developer community. This blog
          publishes original articles, tutorials, and research insights on
          quantum computing — all freely available.
        </p>

        <Heading>The Author</Heading>
        <p style={bodyText}>
          CirQit is developed and maintained by Muhammad Hasnain, a software
          engineer and quantum computing enthusiast based in Pakistan. The
          package is available on PyPI at{" "}
          <a
            href="https://pypi.org/project/cirqit/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--blue2)" }}
          >
            pypi.org/project/cirqit
          </a>
          .
        </p>

        <Heading>Open Source</Heading>
        <p style={bodyText}>
          CirQit is released under the{" "}
          <strong style={{ color: "var(--navy)" }}>MIT License</strong>. You
          are free to use, modify, and distribute the software for any purpose
          including commercial use, provided the original license and copyright
          notice are included.
        </p>

        <Heading>Contact</Heading>
        <p style={bodyText}>
          For questions, bug reports, or feature requests, please open an issue
          on GitHub or visit our PyPI page. We aim to respond to all inquiries
          within 5 business days.
        </p>

        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 32,
            flexWrap: "wrap",
          }}
        >
          <a
            href="https://pypi.org/project/cirqit/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontWeight: 600,
              fontSize: 14,
              color: "#fff",
              background: "var(--blue2)",
              padding: "11px 22px",
              borderRadius: 10,
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            View on PyPI ↗
          </a>
          <a
            href="https://github.com/hasnain369/cirqit"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontWeight: 500,
              fontSize: 14,
              color: "var(--blue2)",
              background: "transparent",
              padding: "11px 22px",
              borderRadius: 10,
              border: "1.5px solid var(--blue3)",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            GitHub →
          </a>
        </div>
      </div>
      <Footer />
    </>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-syne)",
        fontSize: 24,
        fontWeight: 700,
        color: "var(--navy)",
        margin: "40px 0 14px",
        paddingBottom: 12,
        borderBottom: "1px solid var(--border)",
      }}
    >
      {children}
    </h2>
  );
}

const bodyText: React.CSSProperties = {
  fontSize: 16,
  color: "var(--text2)",
  lineHeight: 1.85,
  fontWeight: 300,
  marginBottom: 16,
};

const inlineCode: React.CSSProperties = {
  fontFamily: "var(--font-dm-mono)",
  fontSize: 14,
  background: "rgba(37,99,235,.07)",
  border: "1px solid rgba(37,99,235,.15)",
  padding: "2px 7px",
  borderRadius: 5,
  color: "var(--blue2)",
};
