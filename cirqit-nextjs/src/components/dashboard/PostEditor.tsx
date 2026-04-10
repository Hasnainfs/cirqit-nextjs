"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/lib/auth-context";
import {
  createPost,
  updatePost,
  generateSlug,
  estimateReadTime,
} from "@/lib/posts";
import { Post } from "@/types";
import toast from "react-hot-toast";
import dynamic from "next/dynamic";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

interface Props {
  post: Post | null;
  onSaved: () => void;
  onCancel: () => void;
}

const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    [{ font: [] }, { size: ["small", false, "large", "huge"] }],
    ["bold", "italic", "underline", "strike"],
    [{ color: [] }, { background: [] }],
    [{ align: [] }],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ indent: "-1" }, { indent: "+1" }],
    ["blockquote", "code-block"],
    ["link", "image"],
    ["clean"],
  ],
};

const QUILL_FORMATS = [
  "header", "font", "size",
  "bold", "italic", "underline", "strike",
  "color", "background", "align",
  "list", "bullet", "indent",
  "blockquote", "code-block",
  "link", "image",
];

const EMOJIS = ["⚛", "⚡", "🛡", "🧬", "🔖", "🧮", "⚙", "📋", "🔊"];
const CATEGORIES = [
  "Announcement", "Tutorial", "Research", "Guide",
  "Release", "Case Study", "Opinion",
];

export default function PostEditor({ post, onSaved, onCancel }: Props) {
  const { user } = useAuth();

  // Form state
  const [title, setTitle] = useState(post?.title || "");
  const [slug, setSlug] = useState(post?.slug || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [category, setCategory] = useState(post?.category || "");
  const [tags, setTags] = useState(post?.tags?.join(", ") || "");
  const [status, setStatus] = useState<"draft" | "published">(
    post?.status || "draft"
  );
  const [emoji, setEmoji] = useState(post?.emoji || "⚛");
  const [featuredImage, setFeaturedImage] = useState(post?.featuredImage || "");
  const [content, setContent] = useState(post?.content || "");
  const [saving, setSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [slugManual, setSlugManual] = useState(!!post?.slug);

  // Auto-generate slug from title if not manually edited
  useEffect(() => {
    if (!slugManual && title) {
      setSlug(generateSlug(title));
    }
  }, [title, slugManual]);

  // Word count
  useEffect(() => {
    const text = content.replace(/<[^>]+>/g, " ");
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    setWordCount(words);
  }, [content]);

  const handleSave = async (publish = false) => {
    if (!title.trim()) {
      toast.error("Title is required.");
      return;
    }
    if (!content.trim() || content === "<p><br></p>") {
      toast.error("Content cannot be empty.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        slug: slug || generateSlug(title),
        excerpt: excerpt.trim(),
        content,
        category: category || "Article",
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        status: publish ? "published" as const : status,
        emoji,
        featuredImage,
        thumbnailImage: featuredImage,
        authorId: user?.uid || "",
        authorName: user?.displayName || user?.email || "CirQit",
        readTime: estimateReadTime(content),
      };

      if (post?.id) {
        await updatePost(post.id, payload);
        toast.success(publish ? "Post published!" : "Draft saved.");
      } else {
        await createPost(payload);
        toast.success(publish ? "Post published!" : "Draft saved.");
      }

      onSaved();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save. Check Firebase config.");
    } finally {
      setSaving(false);
    }
  };

  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div
      style={{
        minHeight: "calc(100vh - 94px)",
        display: "flex",
        flexDirection: "column",
        background: "var(--bg2)",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          height: 52,
          background: "#fff",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          flexShrink: 0,
          boxShadow: "0 1px 3px rgba(15,23,42,.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onCancel} style={topBarBtnOut}>
            ← Dashboard
          </button>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title…"
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: 16,
              fontWeight: 700,
              color: "var(--navy)",
              background: "none",
              border: "none",
              outline: "none",
              width: 360,
            }}
          />
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span
            style={{
              fontSize: 12,
              color: "var(--text3)",
              fontFamily: "var(--font-dm-mono)",
              alignSelf: "center",
              marginRight: 8,
            }}
          >
            {wordCount.toLocaleString()} words · ~{readTime} min
          </span>
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            style={topBarBtnOut}
          >
            Save Draft
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            style={topBarBtnPrim}
          >
            {saving ? "Saving…" : "Publish →"}
          </button>
        </div>
      </div>

      {/* Editor body */}
      <div
        style={{ flex: 1, display: "flex", overflow: "hidden", minHeight: 0 }}
      >
        {/* Writing area */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: 32,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              background: "#fff",
              border: "1px solid var(--border)",
              borderRadius: 16,
              overflow: "hidden",
              boxShadow: "var(--sh2)",
              minHeight: 800,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <ReactQuill
              theme="snow"
              value={content}
              onChange={setContent}
              modules={QUILL_MODULES}
              formats={QUILL_FORMATS}
              placeholder="Start writing your article here…"
              style={{ flex: 1 }}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div
          style={{
            width: 260,
            flexShrink: 0,
            background: "#fff",
            borderLeft: "1px solid var(--border)",
            overflowY: "auto",
          }}
        >
          {/* Publish settings */}
          <SidebarSection title="Publish">
            <SidebarLabel>Status</SidebarLabel>
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "draft" | "published")
              }
              style={sidebarSelect}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </SidebarSection>

          {/* Post details */}
          <SidebarSection title="Post Details">
            <SidebarLabel>Category</SidebarLabel>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={sidebarSelect}
            >
              <option value="">Select…</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <SidebarLabel>Tags (comma-separated)</SidebarLabel>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="quantum, python, tutorial"
              style={sidebarInput}
            />

            <SidebarLabel>Excerpt</SidebarLabel>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Short description for blog card…"
              rows={3}
              style={{ ...sidebarInput, resize: "vertical" }}
            />

            <SidebarLabel>Emoji Icon</SidebarLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmoji(e)}
                  style={{
                    fontSize: 20,
                    background: emoji === e ? "var(--bg2)" : "none",
                    border:
                      emoji === e
                        ? "2px solid var(--blue2)"
                        : "1px solid var(--border)",
                    borderRadius: 6,
                    cursor: "pointer",
                    padding: "4px 6px",
                    transition: "all 0.14s",
                  }}
                >
                  {e}
                </button>
              ))}
            </div>
          </SidebarSection>

          {/* URL slug */}
          <SidebarSection title="URL Slug">
            <SidebarLabel>Slug</SidebarLabel>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugManual(true);
                setSlug(e.target.value);
              }}
              placeholder="my-post-slug"
              style={sidebarInput}
            />
            <div
              style={{
                fontSize: 11,
                color: "var(--text3)",
                marginTop: 4,
                fontFamily: "var(--font-dm-mono)",
              }}
            >
              /blog/{slug || "my-post-slug"}
            </div>
          </SidebarSection>

          {/* Featured image */}
          <SidebarSection title="Featured Image">
            <SidebarLabel>Image URL</SidebarLabel>
            <input
              type="url"
              value={featuredImage}
              onChange={(e) => setFeaturedImage(e.target.value)}
              placeholder="https://…"
              style={sidebarInput}
            />
            {featuredImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featuredImage}
                alt="Preview"
                style={{
                  width: "100%",
                  height: 120,
                  objectFit: "cover",
                  borderRadius: 8,
                  marginTop: 8,
                  border: "1px solid var(--border)",
                }}
                onError={(e) =>
                  ((e.target as HTMLImageElement).style.display = "none")
                }
              />
            )}
          </SidebarSection>

          {/* Quick snippets */}
          <SidebarSection title="Quick Insert">
            {[
              {
                label: "📦 Install snippet",
                code: "pip install cirqit\n\nfrom cirqit import QuantumCircuit",
              },
              {
                label: "⚛ Bell state",
                code: "from cirqit import QuantumCircuit\n\nqc = QuantumCircuit(2)\nqc.h(0).cnot(0,1).measure_all()\njob = qc.run_async(shots=1024)\nprint(job.result())",
              },
              {
                label: "⚡ GHZ 100q",
                code: "from cirqit.clifford import ghz_clifford\n\nqc = ghz_clifford(100)\ncounts = qc.run(shots=200)\nprint(counts)",
              },
            ].map(({ label }) => (
              <button
                key={label}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "7px 10px",
                  borderRadius: 6,
                  background: "var(--bg2)",
                  border: "1px solid var(--border)",
                  fontSize: 12,
                  color: "var(--text2)",
                  cursor: "pointer",
                  marginBottom: 6,
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                {label}
              </button>
            ))}
          </SidebarSection>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="width: 260px"] { display: none; }
        }
      `}</style>
    </div>
  );
}

/* ── Sidebar helpers ── */
function SidebarSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        padding: "16px 18px",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: "var(--text3)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 12,
          fontFamily: "var(--font-dm-sans)",
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}

function SidebarLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontSize: 12,
        fontWeight: 600,
        color: "var(--text2)",
        marginBottom: 6,
        marginTop: 10,
        fontFamily: "var(--font-dm-sans)",
      }}
    >
      {children}
    </div>
  );
}

const sidebarInput: React.CSSProperties = {
  width: "100%",
  padding: "8px 10px",
  border: "1px solid var(--border2)",
  borderRadius: 6,
  fontFamily: "var(--font-dm-sans)",
  fontSize: 13,
  color: "var(--text)",
  outline: "none",
  background: "#fff",
};

const sidebarSelect: React.CSSProperties = {
  ...sidebarInput,
  cursor: "pointer",
};

const topBarBtnOut: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans)",
  fontSize: 13,
  fontWeight: 500,
  padding: "7px 15px",
  borderRadius: 8,
  cursor: "pointer",
  border: "1px solid var(--border2)",
  background: "none",
  color: "var(--text2)",
  transition: "all 0.18s",
};

const topBarBtnPrim: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans)",
  fontSize: 13,
  fontWeight: 600,
  padding: "7px 15px",
  borderRadius: 8,
  cursor: "pointer",
  border: "none",
  background: "var(--blue2)",
  color: "#fff",
  transition: "all 0.18s",
};
