import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — CirQit",
  description: "CirQit privacy policy: how we collect, use, and protect your data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "60px 48px 80px", minHeight: "calc(100vh - 94px)" }}>
        <h1 style={{ fontFamily: "var(--font-syne)", fontSize: 40, fontWeight: 800, color: "var(--navy)", letterSpacing: "-1.5px", marginBottom: 8 }}>
          Privacy Policy
        </h1>
        <p style={{ fontSize: 13, color: "var(--text3)", fontFamily: "var(--font-dm-mono)", marginBottom: 40 }}>
          Last updated: April 2026
        </p>

        {[
          {
            title: "Information We Collect",
            body: "This website uses cookies and similar technologies to improve user experience and serve relevant advertisements through Google AdSense. We collect anonymous usage data such as page views, session duration, and general geographic location through analytics tools. We do not collect personally identifiable information unless you voluntarily provide it (e.g., via a contact form).",
          },
          {
            title: "Google AdSense & Advertising",
            body: "We participate in Google AdSense, which uses cookies to serve ads based on your prior visits to this website and other websites. You may opt out of personalized advertising at google.com/settings/ads. Third-party vendors, including Google, use cookies to serve ads based on your prior visits. We do not control or have access to the data Google collects for advertising purposes.",
          },
          {
            title: "Analytics",
            body: "We may use analytics services to understand how visitors interact with our site. This data is collected anonymously and is used solely to improve site content and performance. No personal data is sold or shared with third parties for marketing purposes.",
          },
          {
            title: "Cookies",
            body: "We use essential cookies required for basic site functionality, analytics cookies to understand site usage, advertising cookies for Google AdSense, and functional cookies to remember your preferences. You can manage cookie preferences at any time via the cookie banner on our site.",
          },
          {
            title: "Your Rights",
            body: "You may opt out of personalized advertising at google.com/settings/ads. You may also use your browser settings to block or delete cookies entirely. If you are located in the EU/EEA, you have additional rights under GDPR including the right to access, correct, or delete your data.",
          },
          {
            title: "Data Sharing",
            body: "We do not sell, trade, or rent your personal information to third parties. Aggregated, anonymized data may be used to improve our services. We may share data with service providers (e.g., Firebase, Google Analytics) strictly for operating this website.",
          },
          {
            title: "Changes to This Policy",
            body: "We may update this Privacy Policy from time to time. We will notify users of significant changes by updating the date at the top of this page. Continued use of the site after changes constitutes acceptance of the updated policy.",
          },
        ].map(({ title, body }) => (
          <div key={title}>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: 22, fontWeight: 700, color: "var(--navy)", margin: "36px 0 12px", paddingBottom: 10, borderBottom: "1px solid var(--border)" }}>
              {title}
            </h2>
            <p style={{ fontSize: 16, color: "var(--text2)", lineHeight: 1.85, fontWeight: 300 }}>{body}</p>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}
