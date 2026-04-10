import Link from "next/link";
import { Post, formatDate } from "@/lib/posts";

interface Props {
  posts: Post[];
}

const EMOJIS = ["⚛", "⚡", "🛡", "🧬", "🔖", "🧮", "⚙", "📋", "🔊"];

export default function BlogGrid({ posts }: Props) {
  if (!posts.length) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 0",
          color: "var(--text3)",
        }}
      >
        <div style={{ fontSize: 48, marginBottom: 16 }}>📝</div>
        <p style={{ fontSize: 16 }}>No posts published yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 24,
      }}
    >
      {posts.map((post, i) => (
        <BlogCard key={post.id} post={post} index={i} />
      ))}
      <style>{`
        @media (max-width: 1024px) {
          div[style*="repeat(3,1fr)"] { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 640px) {
          div[style*="repeat(3,1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function BlogCard({ post, index }: { post: Post; index: number }) {
  const emoji = post.emoji || ["⚛", "⚡", "🛡", "🧬"][index % 4];

  return (
    <Link
      href={`/blog/${post.slug}`}
      style={{ textDecoration: "none" }}
    >
      <article
        style={{
          background: "#fff",
          border: "1px solid var(--border)",
          borderRadius: 12,
          overflow: "hidden",
          cursor: "pointer",
          transition: "all 0.22s",
          boxShadow: "var(--sh)",
          height: "100%",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
          (e.currentTarget as HTMLElement).style.boxShadow = "var(--sh2)";
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border2)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "none";
          (e.currentTarget as HTMLElement).style.boxShadow = "var(--sh)";
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        }}
      >
        {/* Thumbnail */}
        <div
          style={{
            height: 180,
            background: post.thumbnailImage
              ? "none"
              : "linear-gradient(135deg,var(--bg3),var(--bg2))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 56,
            borderBottom: "1px solid var(--border)",
            overflow: "hidden",
          }}
        >
          {post.thumbnailImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.thumbnailImage}
              alt={post.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              loading="lazy"
            />
          ) : (
            emoji
          )}
        </div>

        {/* Body */}
        <div style={{ padding: 24 }}>
          <span
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: 11,
              color: "var(--blue2)",
              background: "rgba(37,99,235,.08)",
              border: "1px solid rgba(37,99,235,.15)",
              padding: "3px 10px",
              borderRadius: 100,
              display: "inline-block",
              marginBottom: 12,
            }}
          >
            {post.category || "Article"}
          </span>

          <h2
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: 18,
              fontWeight: 700,
              color: "var(--navy)",
              marginBottom: 8,
              lineHeight: 1.3,
            }}
          >
            {post.title}
          </h2>

          <p
            style={{
              fontSize: 13.5,
              color: "var(--text2)",
              lineHeight: 1.65,
              fontWeight: 300,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.excerpt}
          </p>

          {/* Meta */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 16,
              paddingTop: 14,
              borderTop: "1px solid var(--border)",
              fontSize: 12,
              color: "var(--text3)",
              fontFamily: "var(--font-dm-mono)",
            }}
          >
            <span>{formatDate(post.publishedAt || post.createdAt)}</span>
            <span>{post.readTime || 1} min read</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
