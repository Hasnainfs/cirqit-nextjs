"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

export default function InstallSection() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText("pip install cirqit");
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section style={{ padding: "96px 80px" }}>
      <div
        style={{
          maxWidth: 660,
          margin: "0 auto",
          textAlign: "center",
          background: "#fff",
          border: "1px solid var(--border)",
          borderRadius: 20,
          padding: 48,
          boxShadow: "var(--sh2)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: 11,
            color: "var(--blue2)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          Install
        </div>
        <h2
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: "-1px",
            color: "var(--navy)",
            marginBottom: 6,
          }}
        >
          Ready in one command.
        </h2>
        <p style={{ color: "var(--text3)", fontSize: 14, marginBottom: 0 }}>
          Python 3.8+ · numpy · matplotlib · MIT License
        </p>

        <button
          onClick={copy}
          title="Click to copy"
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: 19,
            color: copied ? "#16a34a" : "var(--blue2)",
            background: "var(--bg2)",
            border: "1px solid var(--border2)",
            padding: "14px 28px",
            borderRadius: 10,
            margin: "20px 0",
            cursor: "pointer",
            display: "inline-block",
            transition: "all 0.18s",
            userSelect: "all",
          }}
        >
          {copied ? "✓ Copied!" : "$ pip install cirqit"}
        </button>

        <div
          style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}
        >
          <Link
            href="/docs"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontWeight: 600,
              fontSize: 15,
              color: "#fff",
              background: "var(--blue2)",
              padding: "13px 28px",
              borderRadius: 12,
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Documentation →
          </Link>
          <a
            href="https://pypi.org/project/cirqit/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontWeight: 500,
              fontSize: 15,
              color: "var(--blue2)",
              background: "transparent",
              padding: "13px 28px",
              borderRadius: 12,
              border: "1.5px solid var(--blue3)",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            View on PyPI ↗
          </a>
        </div>
      </div>
    </section>
  );
}
