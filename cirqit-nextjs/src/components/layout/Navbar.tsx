"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import toast from "react-hot-toast";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/docs", label: "Docs" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, isAdmin, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  const copyInstall = async () => {
    await navigator.clipboard.writeText("pip install cirqit");
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out.");
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 900,
          height: 60,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 48px",
          boxShadow: "0 1px 4px rgba(15,23,42,0.06)",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: 20,
            fontWeight: 800,
            color: "var(--navy)",
            letterSpacing: "-0.5px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "var(--blue2)",
            }}
          />
          CirQit
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {NAV_LINKS.map(({ href, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: 14,
                  fontWeight: 500,
                  color: active ? "var(--blue2)" : "var(--text3)",
                  padding: "7px 14px",
                  borderRadius: 8,
                  background: active ? "rgba(37,99,235,0.08)" : "transparent",
                  textDecoration: "none",
                  transition: "all 0.18s",
                }}
              >
                {label}
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              href="/dashboard"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 14,
                fontWeight: 500,
                color:
                  pathname.startsWith("/dashboard")
                    ? "var(--blue2)"
                    : "var(--text3)",
                padding: "7px 14px",
                borderRadius: 8,
                background: pathname.startsWith("/dashboard")
                  ? "rgba(37,99,235,0.08)"
                  : "transparent",
                textDecoration: "none",
              }}
            >
              Dashboard
            </Link>
          )}

          {user ? (
            <button
              onClick={handleSignOut}
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 13,
                fontWeight: 600,
                color: "#fff",
                background: "var(--navy)",
                padding: "8px 18px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                marginLeft: 8,
                transition: "all 0.18s",
              }}
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 13,
                fontWeight: 600,
                color: "var(--text2)",
                padding: "7px 14px",
                borderRadius: 8,
                textDecoration: "none",
              }}
            >
              Login
            </Link>
          )}

          <button
            onClick={copyInstall}
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 13,
              fontWeight: 600,
              color: "#fff",
              background: copied ? "#16a34a" : "var(--blue2)",
              padding: "8px 18px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              marginLeft: 4,
              transition: "all 0.18s",
            }}
          >
            {copied ? "✓ Copied!" : "pip install cirqit"}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 22,
            color: "var(--text)",
          }}
          className="mobile-nav-btn"
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            top: 60,
            left: 0,
            right: 0,
            background: "#fff",
            borderBottom: "1px solid var(--border)",
            padding: "12px 20px",
            zIndex: 899,
            boxShadow: "var(--sh2)",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: "var(--text2)",
                padding: "10px 16px",
                borderRadius: 8,
                textDecoration: "none",
              }}
            >
              {label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/dashboard"
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: "var(--blue2)",
                padding: "10px 16px",
                borderRadius: 8,
                textDecoration: "none",
              }}
            >
              Dashboard
            </Link>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mobile-nav-btn { display: block !important; }
          nav > div:nth-child(2) { display: none !important; }
        }
      `}</style>
    </>
  );
}
