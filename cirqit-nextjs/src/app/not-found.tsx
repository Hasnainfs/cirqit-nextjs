import Link from "next/link";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <div
        style={{
          minHeight: "calc(100vh - 94px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "60px 24px",
          background: "linear-gradient(160deg,#fff 0%,#f0f4ff 100%)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: 120,
            fontWeight: 800,
            color: "var(--bg3)",
            lineHeight: 1,
            marginBottom: 8,
          }}
        >
          404
        </div>
        <h1
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: 28,
            fontWeight: 700,
            color: "var(--navy)",
            marginBottom: 12,
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            fontSize: 16,
            color: "var(--text3)",
            maxWidth: 400,
            lineHeight: 1.7,
            marginBottom: 32,
          }}
        >
          The qubit you&apos;re looking for collapsed to |0⟩. Let&apos;s get
          you back to a known state.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontWeight: 600,
              fontSize: 14,
              color: "#fff",
              background: "var(--blue2)",
              padding: "11px 22px",
              borderRadius: 10,
              textDecoration: "none",
            }}
          >
            → Home
          </Link>
          <Link
            href="/blog"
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
            }}
          >
            Blog
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
