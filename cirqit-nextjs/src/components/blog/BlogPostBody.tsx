"use client";

import { useEffect } from "react";
import { incrementReads, incrementViews } from "@/lib/posts";

interface Props {
  postId: string;
  content: string;
}

export default function BlogPostBody({ postId, content }: Props) {
  useEffect(() => {
    // Increment view count on load
    incrementViews(postId).catch(() => {});

    // Track read: fire when user reaches bottom of article
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          incrementReads(postId).catch(() => {});
          observer.disconnect();
        }
      },
      { threshold: 0.9 }
    );

    const sentinel = document.getElementById("article-end");
    if (sentinel) observer.observe(sentinel);

    return () => observer.disconnect();
  }, [postId]);

  return (
    <>
      <div
        className="blog-body"
        style={{
          fontSize: 17,
          color: "var(--text)",
          lineHeight: 1.85,
          fontWeight: 300,
        }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      {/* Sentinel for read tracking */}
      <div id="article-end" style={{ height: 1 }} />
    </>
  );
}
