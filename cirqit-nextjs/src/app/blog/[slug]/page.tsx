import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug, getPublishedPosts, formatDate } from "@/lib/posts";
import BlogPostBody from "@/components/blog/BlogPostBody";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

interface Props {
  params: { slug: string };
}

export const revalidate = 60;

// Generate static paths for all published posts
export async function generateStaticParams() {
  try {
    const posts = await getPublishedPosts(100);
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const post = await getPostBySlug(params.slug);
    if (!post) return { title: "Post Not Found" };
    return {
      title: post.title,
      description: post.excerpt,
      alternates: { canonical: `/blog/${post.slug}` },
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: "article",
        publishedTime:
          post.publishedAt instanceof Date
            ? post.publishedAt.toISOString()
            : undefined,
        authors: [post.authorName || "CirQit"],
        tags: post.tags,
      },
    };
  } catch {
    return { title: "Blog Post" };
  }
}

export default async function BlogPostPage({ params }: Props) {
  let post = null;
  try {
    post = await getPostBySlug(params.slug);
  } catch {
    // Firebase not configured
  }

  if (!post) notFound();

  // Article schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Person", name: post.authorName || "CirQit" },
    publisher: {
      "@type": "Organization",
      name: "CirQit",
      url: "https://cirqit.dev",
    },
    datePublished:
      post.publishedAt instanceof Date
        ? post.publishedAt.toISOString()
        : new Date().toISOString(),
    dateModified:
      post.updatedAt instanceof Date
        ? post.updatedAt.toISOString()
        : new Date().toISOString(),
    image: post.featuredImage || undefined,
    url: `https://cirqit.dev/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div
        style={{
          minHeight: "100vh",
          background: "var(--bg)",
        }}
      >
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            padding: "60px 48px",
          }}
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            style={{
              fontSize: 13,
              color: "var(--text3)",
              marginBottom: 28,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Link href="/" style={{ color: "var(--text3)", textDecoration: "none" }}>
              Home
            </Link>
            <span style={{ color: "var(--border2)" }}>›</span>
            <Link href="/blog" style={{ color: "var(--text3)", textDecoration: "none" }}>
              Blog
            </Link>
            <span style={{ color: "var(--border2)" }}>›</span>
            <span style={{ color: "var(--text2)" }}>{post.title}</span>
          </nav>

          {/* Category */}
          <span
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: 11,
              color: "var(--blue2)",
              background: "rgba(37,99,235,.08)",
              border: "1px solid rgba(37,99,235,.15)",
              padding: "4px 12px",
              borderRadius: 100,
              display: "inline-block",
              marginBottom: 18,
            }}
          >
            {post.category}
          </span>

          {/* Title */}
          <h1
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(28px,4vw,40px)",
              fontWeight: 800,
              color: "var(--navy)",
              letterSpacing: "-1.5px",
              lineHeight: 1.1,
              marginBottom: 18,
            }}
          >
            {post.title}
          </h1>

          {/* Meta row */}
          <div
            style={{
              display: "flex",
              gap: 24,
              fontSize: 13,
              color: "var(--text3)",
              marginBottom: 36,
              fontFamily: "var(--font-dm-mono)",
              flexWrap: "wrap",
            }}
          >
            <span>{formatDate(post.publishedAt || post.createdAt)}</span>
            <span>{post.readTime || 1} min read</span>
            <span>{post.views?.toLocaleString() || 0} views</span>
            {post.tags?.length > 0 && (
              <span>{post.tags.slice(0, 3).join(" · ")}</span>
            )}
          </div>

          <div
            style={{
              height: 1,
              background: "var(--border)",
              marginBottom: 40,
            }}
          />

          {/* Featured image */}
          {post.featuredImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.featuredImage}
              alt={post.title}
              style={{
                width: "100%",
                maxHeight: 420,
                objectFit: "cover",
                borderRadius: 12,
                marginBottom: 36,
                border: "1px solid var(--border)",
              }}
            />
          )}

          {/* Post body */}
          <BlogPostBody postId={post.id} content={post.content} />

          {/* Back link */}
          <div
            style={{
              marginTop: 56,
              paddingTop: 24,
              borderTop: "1px solid var(--border)",
            }}
          >
            <Link
              href="/blog"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 14,
                color: "var(--text3)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              ← Back to Blog
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
