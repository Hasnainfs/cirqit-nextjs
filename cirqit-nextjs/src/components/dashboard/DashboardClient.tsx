"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  getAllPosts,
  deletePost,
  formatDate,
} from "@/lib/posts";
import { Post } from "@/types";
import toast from "react-hot-toast";
import Link from "next/link";
import PostEditor from "@/components/dashboard/PostEditor";

type DashView = "overview" | "posts" | "new-post" | "edit-post";

export default function DashboardClient() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const router = useRouter();

  const [view, setView] = useState<DashView>("overview");
  const [posts, setPosts] = useState<Post[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  // Auth guard
  useEffect(() => {
    if (!loading && !user) router.replace("/login");
    if (!loading && user && !isAdmin) {
      toast.error("Access denied. Admin only.");
      router.replace("/");
    }
  }, [user, isAdmin, loading, router]);

  const loadPosts = useCallback(async () => {
    setPostsLoading(true);
    try {
      const data = await getAllPosts();
      setPosts(data);
    } catch {
      toast.error("Failed to load posts.");
    } finally {
      setPostsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) loadPosts();
  }, [isAdmin, loadPosts]);

  if (loading || !user || !isAdmin) {
    return (
      <div
        style={{
          minHeight: "calc(100vh - 94px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 14, color: "var(--text3)" }}>
          Checking access…
        </div>
      </div>
    );
  }

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await deletePost(id);
      toast.success("Post deleted.");
      loadPosts();
    } catch {
      toast.error("Failed to delete.");
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace("/login");
  };

  // ── EDITOR VIEWS ──
  if (view === "new-post" || view === "edit-post") {
    return (
      <PostEditor
        post={view === "edit-post" ? editingPost : null}
        onSaved={() => {
          setView("posts");
          loadPosts();
        }}
        onCancel={() => setView("posts")}
      />
    );
  }

  // ── STATS ──
  const published = posts.filter((p) => p.status === "published").length;
  const drafts = posts.filter((p) => p.status !== "published").length;
  const totalViews = posts.reduce((s, p) => s + (p.views || 0), 0);
  const totalReads = posts.reduce((s, p) => s + (p.reads || 0), 0);

  return (
    <div
      style={{
        minHeight: "calc(100vh - 94px)",
        background: "var(--bg2)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 48px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 32,
          }}
        >
          <div>
            <h1
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: 32,
                fontWeight: 800,
                color: "var(--navy)",
                letterSpacing: "-1px",
              }}
            >
              Dashboard
            </h1>
            <p style={{ fontSize: 13, color: "var(--text3)", marginTop: 4 }}>
              Welcome, {user.displayName || user.email}
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={() => {
                setEditingPost(null);
                setView("new-post");
              }}
              style={primaryBtn}
            >
              + New Post
            </button>
            <button onClick={handleSignOut} style={outlineBtn}>
              Sign Out
            </button>
          </div>
        </div>

        {/* KPI cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 16,
            marginBottom: 28,
          }}
        >
          {[
            { label: "Total Views", value: totalViews.toLocaleString() },
            { label: "Total Reads", value: totalReads.toLocaleString() },
            { label: "Published", value: published },
            { label: "Drafts", value: drafts },
          ].map(({ label, value }) => (
            <div
              key={label}
              style={{
                background: "#fff",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "24px 20px",
                boxShadow: "var(--sh)",
              }}
            >
              <div
                style={{ fontSize: 13, color: "var(--text3)", marginBottom: 8 }}
              >
                {label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: 32,
                  fontWeight: 800,
                  color: "var(--navy)",
                }}
              >
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* Posts table */}
        <div
          style={{
            background: "#fff",
            border: "1px solid var(--border)",
            borderRadius: 12,
            boxShadow: "var(--sh)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "20px 24px",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: 18,
                fontWeight: 700,
                color: "var(--navy)",
              }}
            >
              All Posts
            </h2>
            <span
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: 12,
                color: "var(--text3)",
              }}
            >
              {posts.length} total
            </span>
          </div>

          {postsLoading ? (
            <div
              style={{
                padding: "48px",
                textAlign: "center",
                color: "var(--text3)",
              }}
            >
              Loading posts…
            </div>
          ) : posts.length === 0 ? (
            <div
              style={{
                padding: "48px",
                textAlign: "center",
                color: "var(--text3)",
              }}
            >
              No posts yet.{" "}
              <button
                onClick={() => setView("new-post")}
                style={{
                  color: "var(--blue2)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 14,
                }}
              >
                Create your first post →
              </button>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "var(--bg2)" }}>
                    {[
                      "Title",
                      "Category",
                      "Status",
                      "Date",
                      "Views",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: "12px 16px",
                          textAlign: "left",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "var(--text3)",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr
                      key={post.id}
                      style={{ borderBottom: "1px solid var(--border)" }}
                    >
                      <td
                        style={{
                          padding: "14px 16px",
                          maxWidth: 260,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          fontWeight: 500,
                          color: "var(--navy)",
                          fontSize: 14,
                        }}
                        title={post.title}
                      >
                        {post.title}
                      </td>
                      <td
                        style={{
                          padding: "14px 16px",
                          fontSize: 13,
                          color: "var(--text2)",
                        }}
                      >
                        {post.category || "—"}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-dm-mono)",
                            fontSize: 11,
                            padding: "3px 10px",
                            borderRadius: 100,
                            background:
                              post.status === "published"
                                ? "rgba(22,163,74,.12)"
                                : "rgba(100,116,139,.1)",
                            color:
                              post.status === "published"
                                ? "#16a34a"
                                : "var(--text3)",
                          }}
                        >
                          {post.status}
                        </span>
                      </td>
                      <td
                        style={{
                          padding: "14px 16px",
                          fontSize: 12,
                          color: "var(--text3)",
                          fontFamily: "var(--font-dm-mono)",
                        }}
                      >
                        {formatDate(post.createdAt)}
                      </td>
                      <td
                        style={{
                          padding: "14px 16px",
                          fontSize: 13,
                          color: "var(--text2)",
                          fontFamily: "var(--font-dm-mono)",
                        }}
                      >
                        {(post.views || 0).toLocaleString()}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button
                            onClick={() => {
                              setEditingPost(post);
                              setView("edit-post");
                            }}
                            style={{
                              padding: "5px 12px",
                              fontSize: 12,
                              fontWeight: 500,
                              color: "var(--blue2)",
                              background: "rgba(37,99,235,.08)",
                              border: "1px solid rgba(37,99,235,.2)",
                              borderRadius: 6,
                              cursor: "pointer",
                              fontFamily: "var(--font-dm-sans)",
                            }}
                          >
                            Edit
                          </button>
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            style={{
                              padding: "5px 12px",
                              fontSize: 12,
                              fontWeight: 500,
                              color: "var(--text3)",
                              background: "var(--bg2)",
                              border: "1px solid var(--border)",
                              borderRadius: 6,
                              cursor: "pointer",
                              fontFamily: "var(--font-dm-sans)",
                              textDecoration: "none",
                              display: "inline-block",
                            }}
                          >
                            View
                          </Link>
                          <button
                            onClick={() => handleDelete(post.id, post.title)}
                            style={{
                              padding: "5px 12px",
                              fontSize: 12,
                              fontWeight: 500,
                              color: "#ef4444",
                              background: "rgba(239,68,68,.08)",
                              border: "1px solid rgba(239,68,68,.2)",
                              borderRadius: 6,
                              cursor: "pointer",
                              fontFamily: "var(--font-dm-sans)",
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const primaryBtn: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans)",
  fontSize: 14,
  fontWeight: 600,
  color: "#fff",
  background: "var(--blue2)",
  padding: "9px 18px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
};

const outlineBtn: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans)",
  fontSize: 14,
  fontWeight: 500,
  color: "var(--text2)",
  background: "#fff",
  padding: "9px 18px",
  borderRadius: 8,
  border: "1px solid var(--border2)",
  cursor: "pointer",
};
