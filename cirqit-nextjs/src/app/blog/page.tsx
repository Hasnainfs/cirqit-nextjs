import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/posts";
import BlogGrid from "@/components/blog/BlogGrid";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Blog — Quantum Computing Tutorials & Guides",
  description:
    "Quantum computing articles, tutorials, and CirQit updates. Learn about quantum circuits, algorithms, error correction, and Python simulation.",
  alternates: { canonical: "/blog" },
};

// Revalidate every 60 seconds (ISR)
export const revalidate = 60;

export default async function BlogPage() {
  let posts = [];
  try {
    posts = await getPublishedPosts(30);
  } catch {
    // Firebase not configured: show empty state
    posts = [];
  }

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          background: "var(--bg)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "60px 48px",
          }}
        >
          {/* Header */}
          <h1
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: 40,
              fontWeight: 800,
              color: "var(--navy)",
              letterSpacing: "-1.5px",
              marginBottom: 10,
            }}
          >
            Blog
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "var(--text2)",
              fontWeight: 300,
              marginBottom: 48,
            }}
          >
            Quantum computing articles, tutorials, and CirQit updates.
          </p>

          <BlogGrid posts={posts} />
        </div>
      </div>
      <Footer />
    </>
  );
}
