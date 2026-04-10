"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type CookieDecision = "accepted" | "rejected" | "custom" | null;

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [prefs, setPrefs] = useState({
    analytics: true,
    ads: true,
    functional: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem("cq_cookies");
    if (!saved) {
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const save = (decision: CookieDecision, custom?: typeof prefs) => {
    const data = {
      decision,
      essential: true,
      analytics: decision === "accepted" || (custom?.analytics ?? false),
      ads: decision === "accepted" || (custom?.ads ?? false),
      functional: decision === "accepted" || (custom?.functional ?? false),
      date: new Date().toISOString(),
    };
    localStorage.setItem("cq_cookies", JSON.stringify(data));
    setVisible(false);
    setModalOpen(false);
  };

  if (!visible && !modalOpen) return null;

  return (
    <>
      {/* Banner */}
      {visible && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            left: 24,
            right: 24,
            zIndex: 8000,
            background: "var(--navy)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            boxShadow: "0 8px 40px rgba(0,0,0,0.3)",
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          <p style={{ fontSize: 14, color: "#94a3b8", flex: 1, minWidth: 260 }}>
            <strong style={{ color: "#fff" }}>We use cookies</strong> — to
            improve your experience, analyze traffic, and serve relevant ads.
            Read our{" "}
            <Link
              href="/privacy"
              style={{ color: "var(--blue3)", textDecoration: "underline" }}
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button
              onClick={() => setModalOpen(true)}
              style={outlineBtn}
            >
              Customize
            </button>
            <button onClick={() => save("rejected")} style={outlineBtn}>
              Reject All
            </button>
            <button onClick={() => save("accepted")} style={primaryBtn}>
              Accept All
            </button>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {modalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9000,
            background: "rgba(15,23,42,0.7)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 20,
              width: 480,
              maxWidth: "94vw",
              boxShadow: "0 32px 80px rgba(15,23,42,0.25)",
            }}
          >
            <div
              style={{
                padding: "20px 24px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "var(--navy)",
                }}
              >
                Cookie Preferences
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: 20,
                  cursor: "pointer",
                  color: "var(--text3)",
                }}
              >
                ×
              </button>
            </div>
            <div style={{ padding: "8px 24px" }}>
              {[
                {
                  key: "essential",
                  label: "Essential Cookies",
                  desc: "Required for basic site functionality. Cannot be disabled.",
                  always: true,
                },
                {
                  key: "analytics",
                  label: "Analytics Cookies",
                  desc: "Help us understand how visitors use our site — anonymously.",
                  always: false,
                },
                {
                  key: "ads",
                  label: "Advertising Cookies (Google AdSense)",
                  desc: "Used to display relevant ads based on your interests.",
                  always: false,
                },
                {
                  key: "functional",
                  label: "Functional Cookies",
                  desc: "Remember your preferences and settings across visits.",
                  always: false,
                },
              ].map(({ key, label, desc, always }) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 16,
                    padding: "14px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--navy)",
                        marginBottom: 3,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--text3)",
                        lineHeight: 1.6,
                      }}
                    >
                      {desc}
                    </div>
                    {always && (
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--teal)",
                          marginTop: 4,
                          fontFamily: "var(--font-dm-mono)",
                        }}
                      >
                        Always active
                      </div>
                    )}
                  </div>
                  <input
                    type="checkbox"
                    checked={
                      always ||
                        prefs[key as keyof typeof prefs]
                    }
                    disabled={always}
                    onChange={(e) =>
                      setPrefs((p) => ({
                        ...p,
                        [key]: e.target.checked,
                      }))
                    }
                    style={{ width: 18, height: 18, accentColor: "var(--blue2)", flexShrink: 0 }}
                  />
                </div>
              ))}
            </div>
            <div
              style={{
                padding: "16px 24px",
                display: "flex",
                gap: 8,
                justifyContent: "flex-end",
              }}
            >
              <button onClick={() => save("rejected")} style={outlineBtn}>
                Reject All
              </button>
              <button
                onClick={() => save("custom", prefs)}
                style={primaryBtn}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const primaryBtn: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans)",
  fontSize: 13,
  fontWeight: 600,
  color: "#fff",
  background: "var(--blue2)",
  padding: "9px 18px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
};

const outlineBtn: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans)",
  fontSize: 13,
  fontWeight: 500,
  color: "#94a3b8",
  background: "none",
  padding: "9px 18px",
  borderRadius: 8,
  border: "1px solid rgba(255,255,255,0.12)",
  cursor: "pointer",
};
