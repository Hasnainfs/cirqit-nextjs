import type { Metadata } from "next";
import { Syne, DM_Sans, DM_Mono } from "next/font/google";
import "@/styles/globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Ticker from "@/components/layout/Ticker";
import CookieBanner from "@/components/ui/CookieBanner";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://cirqit.dev"),
  title: {
    default: "CirQit — Python Quantum Circuit Simulator | pip install cirqit",
    template: "%s | CirQit",
  },
  description:
    "CirQit is a professional Python quantum circuit simulator. 6 backends, 20+ gates, zero heavy dependencies. The best Qiskit alternative for researchers and students.",
  keywords: [
    "quantum computing",
    "quantum circuit simulator",
    "python quantum",
    "qiskit alternative",
    "quantum gates",
    "VQC",
    "quantum error correction",
    "numpy quantum",
    "cirqit",
  ],
  authors: [{ name: "CirQit", url: "https://cirqit.dev" }],
  creator: "CirQit",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cirqit.dev",
    siteName: "CirQit",
    title: "CirQit — Python Quantum Circuit Simulator",
    description:
      "Professional quantum circuit simulator. 6 backends, 20+ gates, zero heavy dependencies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CirQit — Python Quantum Circuit Simulator",
    description: "6 backends, 20+ gates, zero heavy deps. pip install cirqit",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body>
        <AuthProvider>
          <Ticker />
          <Navbar />
          <main className="pt-[94px]">{children}</main>
          <CookieBanner />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#0a1628",
                color: "#fff",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "14px",
                borderRadius: "12px",
                padding: "12px 20px",
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
