"use client";

import { useState } from "react";
import { DOCS_CONTENT } from "@/lib/docs-content";
import { DocSection } from "@/types";

export default function DocsLayout() {
  const firstSection = DOCS_CONTENT[0].items[0];
  const [active, setActive] = useState<DocSection>(firstSection);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "calc(100vh - 94px)",
        background: "var(--bg)",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: 240,
          flexShrink: 0,
          borderRight: "1px solid var(--border)",
          background: "var(--bg)",
          padding: "32px 16px",
          position: "sticky",
          top: 94,
          height: "calc(100vh - 94px)",
          overflowY: "auto",
        }}
      >
        {DOCS_CONTENT.map((group) => (
          <div key={group.title}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "var(--text3)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                padding: "0 12px",
                margin: "20px 0 8px",
              }}
            >
              {group.title}
            </div>
            {group.items.map((item) => (
              <button
                key={item.key}
                onClick={() => setActive(item)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "8px 12px",
                  borderRadius: 8,
                  fontSize: 13.5,
                  color:
                    active.key === item.key
                      ? "var(--blue2)"
                      : "var(--text2)",
                  background:
                    active.key === item.key
                      ? "rgba(37,99,235,0.08)"
                      : "transparent",
                  fontWeight: active.key === item.key ? 500 : 400,
                  cursor: "pointer",
                  border: "none",
                  marginBottom: 2,
                  transition: "all 0.15s",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                {item.heading}
              </button>
            ))}
          </div>
        ))}
      </aside>

      {/* Main content */}
      <main
        style={{
          flex: 1,
          padding: "56px 72px",
          maxWidth: 860,
          overflowY: "auto",
        }}
      >
        <div
          className="docs-body"
          dangerouslySetInnerHTML={{ __html: active.content }}
        />
      </main>

      <style>{`
        @media (max-width: 768px) {
          aside { display: none; }
          main { padding: 32px 24px !important; }
        }
      `}</style>
    </div>
  );
}
