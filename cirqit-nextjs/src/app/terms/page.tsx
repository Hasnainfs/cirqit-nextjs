import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — CirQit",
  description: "CirQit terms of service and acceptable use policy.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "60px 48px 80px", minHeight: "calc(100vh - 94px)" }}>
        <h1 style={{ fontFamily: "var(--font-syne)", fontSize: 40, fontWeight: 800, color: "var(--navy)", letterSpacing: "-1.5px", marginBottom: 8 }}>
          Terms of Service
        </h1>
        <p style={{ fontSize: 13, color: "var(--text3)", fontFamily: "var(--font-dm-mono)", marginBottom: 40 }}>
          Last updated: April 2026
        </p>

        {[
          {
            title: "MIT License",
            body: "CirQit software is released under the MIT License. You are free to use, modify, and distribute the software for any purpose including commercial use, provided the original license and copyright notice are included in all copies or substantial portions of the software.",
          },
          {
            title: "Website Content",
            body: "Blog content on this website is the intellectual property of CirQit. Reproduction of articles in full is not permitted without written permission. Short excerpts (up to 150 words) with proper attribution and a link back to the original are acceptable.",
          },
          {
            title: "Disclaimer of Warranties",
            body: "This website and the CirQit software are provided \"as is\" without any warranties, express or implied. CirQit is not responsible for any errors, omissions, or inaccuracies in the content. Use of the software and website is at your own risk.",
          },
          {
            title: "Advertising Disclosure",
            body: "This site participates in Google AdSense, an advertising program that displays relevant advertisements to help fund the free content and open-source development we provide. Advertisements are clearly distinguished from editorial content. We do not endorse advertised products or services.",
          },
          {
            title: "Acceptable Use",
            body: "You agree not to use this website or the CirQit library to engage in any unlawful activities, distribute malware, or attempt to gain unauthorized access to any systems. Any use that interferes with or disrupts the website is prohibited.",
          },
          {
            title: "Limitation of Liability",
            body: "In no event shall CirQit or its contributors be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with the use of this website or the CirQit software.",
          },
          {
            title: "Governing Law",
            body: "These terms shall be governed by and construed in accordance with applicable international open-source software law. Any disputes shall be resolved in good faith.",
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
