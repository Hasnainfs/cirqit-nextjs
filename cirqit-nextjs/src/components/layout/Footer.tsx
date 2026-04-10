import Link from "next/link";

const PRODUCT_LINKS = [
  { href: "/docs", label: "Documentation" },
  { href: "https://pypi.org/project/cirqit/", label: "PyPI Package", external: true },
  { href: "/blog", label: "Blog" },
];

const RESOURCE_LINKS = [
  { href: "/docs#install", label: "Quick Start" },
  { href: "/docs#circuit", label: "API Reference" },
  { href: "/docs#algorithms", label: "Examples" },
];

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/about", label: "About" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--navy)",
        padding: "40px 80px",
        fontSize: 13,
        color: "#94a3b8",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 48,
          marginBottom: 36,
        }}
      >
        {/* Brand */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: 18,
              fontWeight: 800,
              color: "#fff",
              marginBottom: 10,
            }}
          >
            CirQit
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#64748b",
              fontWeight: 300,
              lineHeight: 1.7,
            }}
          >
            Professional quantum circuit simulator for Python. Zero heavy
            dependencies.{" "}
            <code
              style={{
                fontFamily: "var(--font-dm-mono)",
                color: "#94a3b8",
                fontSize: 12,
              }}
            >
              pip install cirqit
            </code>
          </div>
        </div>

        {/* Product */}
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 12,
            }}
          >
            Product
          </div>
          {PRODUCT_LINKS.map(({ href, label, external }) =>
            external ? (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  color: "#64748b",
                  marginBottom: 8,
                  textDecoration: "none",
                  transition: "color 0.15s",
                }}
              >
                {label} ↗
              </a>
            ) : (
              <Link
                key={href}
                href={href}
                style={{
                  display: "block",
                  color: "#64748b",
                  marginBottom: 8,
                  textDecoration: "none",
                }}
              >
                {label}
              </Link>
            )
          )}
        </div>

        {/* Resources */}
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 12,
            }}
          >
            Resources
          </div>
          {RESOURCE_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                display: "block",
                color: "#64748b",
                marginBottom: 8,
                textDecoration: "none",
              }}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Legal */}
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 12,
            }}
          >
            Legal
          </div>
          {LEGAL_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                display: "block",
                color: "#64748b",
                marginBottom: 8,
                textDecoration: "none",
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <div style={{ fontSize: 12, color: "#475569" }}>
          © {new Date().getFullYear()} CirQit. All rights reserved. MIT
          License.
        </div>
        <div style={{ fontSize: 12, color: "#475569" }}>
          Python 3.8+ · numpy · matplotlib · MIT License
        </div>
      </div>
    </footer>
  );
}
