import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Contact — CirQit",
  description: "Get in touch with the CirQit team. Report bugs, ask questions, or discuss quantum computing.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "60px 48px 80px", minHeight: "calc(100vh - 94px)" }}>
        <h1 style={{ fontFamily: "var(--font-syne)", fontSize: 40, fontWeight: 800, color: "var(--navy)", letterSpacing: "-1.5px", marginBottom: 12 }}>
          Contact Us
        </h1>
        <p style={{ fontSize: 16, color: "var(--text2)", fontWeight: 300, lineHeight: 1.85, marginBottom: 40 }}>
          Have a question about CirQit? Found a bug? Want to contribute? We&apos;d love to hear from you.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 40 }}>
          {[
            { icon: "📦", title: "PyPI Package", desc: "Install and release notes", href: "https://pypi.org/project/cirqit/", link: "pypi.org/project/cirqit" },
            { icon: "🐙", title: "GitHub", desc: "Source code and issues", href: "https://github.com/hasnain369/cirqit", link: "github.com/hasnain369/cirqit" },
            { icon: "📝", title: "Blog", desc: "Tutorials and articles", href: "/blog", link: "cirqit.dev/blog" },
            { icon: "📖", title: "Documentation", desc: "Full API reference", href: "/docs", link: "cirqit.dev/docs" },
          ].map(({ icon, title, desc, href, link }) => (
            <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{ display: "block", textDecoration: "none", background: "#fff", border: "1px solid var(--border)", borderRadius: 12, padding: "20px 22px", boxShadow: "var(--sh)", transition: "all 0.2s" }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontFamily: "var(--font-syne)", fontSize: 16, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 8 }}>{desc}</div>
              <div style={{ fontFamily: "var(--font-dm-mono)", fontSize: 11, color: "var(--blue2)" }}>{link}</div>
            </a>
          ))}
        </div>

        <div style={{ background: "rgba(37,99,235,.06)", border: "1px solid rgba(37,99,235,.15)", borderRadius: 12, padding: "20px 24px" }}>
          <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7 }}>
            <strong style={{ color: "var(--navy)" }}>Response time:</strong> We aim to respond to all inquiries within 5 business days.
            For fastest support, please open an issue on GitHub with a minimal reproducible example.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
