"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import toast from "react-hot-toast";
import Link from "next/link";

export default function LoginForm() {
  const { signIn, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    try {
      await signIn(email, password);
      toast.success("Welcome back!");
      router.push("/dashboard");
    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : "Invalid credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      toast.success("Signed in with Google!");
      router.push("/dashboard");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Google sign-in failed.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        padding: 48,
        width: 380,
        boxShadow: "0 32px 80px rgba(15,23,42,0.15)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: 24,
            fontWeight: 800,
            color: "var(--navy)",
            marginBottom: 4,
          }}
        >
          CirQit Admin
        </div>
        <div style={{ fontSize: 13, color: "var(--text3)" }}>
          Sign in to manage your site
        </div>
      </div>

      {/* Google button */}
      <button
        onClick={handleGoogle}
        disabled={googleLoading}
        style={{
          width: "100%",
          padding: "12px",
          border: "1.5px solid var(--border2)",
          borderRadius: 8,
          background: "#fff",
          fontFamily: "var(--font-dm-sans)",
          fontSize: 14,
          fontWeight: 500,
          color: "var(--text)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          marginBottom: 20,
          transition: "all 0.15s",
          opacity: googleLoading ? 0.6 : 1,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 18 18">
          <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 002.38-5.88c0-.57-.05-.66-.15-1.18z"/>
          <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 01-7.18-2.54H1.83v2.07A8 8 0 008.98 17z"/>
          <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 010-3.04V5.41H1.83a8 8 0 000 7.18l2.67-2.07z"/>
          <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 001.83 5.4L4.5 7.49a4.77 4.77 0 014.48-3.3z"/>
        </svg>
        {googleLoading ? "Signing in..." : "Continue with Google"}
      </button>

      {/* Divider */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        <span style={{ fontSize: 12, color: "var(--text3)" }}>or</span>
        <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
      </div>

      {/* Email form */}
      <form onSubmit={handleSubmit}>
        <label
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "var(--text2)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 8,
            display: "block",
          }}
        >
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@cirqit.dev"
          required
          style={inputStyle}
        />

        <label
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "var(--text2)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 8,
            display: "block",
          }}
        >
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          style={{ ...inputStyle, marginBottom: 20 }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 13,
            background: loading ? "#93c5fd" : "var(--blue2)",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontFamily: "var(--font-dm-sans)",
            fontSize: 15,
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s",
          }}
        >
          {loading ? "Signing in..." : "Sign In →"}
        </button>
      </form>

      <div
        style={{
          marginTop: 20,
          textAlign: "center",
          fontSize: 13,
          color: "var(--text3)",
        }}
      >
        <Link
          href="/"
          style={{ color: "var(--text3)", textDecoration: "underline" }}
        >
          ← Back to site
        </Link>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  border: "1.5px solid var(--border2)",
  borderRadius: 8,
  fontFamily: "var(--font-dm-sans)",
  fontSize: 14,
  color: "var(--text)",
  outline: "none",
  marginBottom: 16,
  transition: "border-color 0.18s",
};
