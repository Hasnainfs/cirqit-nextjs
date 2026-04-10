import type { Metadata } from "next";
import DocsLayout from "@/components/docs/DocsLayout";

export const metadata: Metadata = {
  title: "Documentation — CirQit Python Quantum Simulator",
  description:
    "Complete API reference for CirQit: installation, quick start, QuantumCircuit, gates, noise models, VQC, error correction, and more.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return <DocsLayout />;
}
