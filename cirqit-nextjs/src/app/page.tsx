import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import Features from "@/components/home/Features";
import Backends from "@/components/home/Backends";
import InstallSection from "@/components/home/InstallSection";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "CirQit — Python Quantum Circuit Simulator | pip install cirqit",
  description:
    "CirQit is a professional Python quantum circuit simulator. 6 backends, 20+ gates, zero heavy dependencies. The best Qiskit alternative for researchers and students.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Features />
      <Backends />
      <InstallSection />
      <Footer />
    </>
  );
}
