import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  increment,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Post, PostInput } from "@/types";

const POSTS_COLLECTION = "posts";

// ── Slug generator ────────────────────────────────────────────
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

// ── Read time estimator ───────────────────────────────────────
export function estimateReadTime(htmlContent: string): number {
  const text = htmlContent.replace(/<[^>]+>/g, " ");
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

// ── Fetch all published posts ──────────────────────────────────
export async function getPublishedPosts(limitCount = 20): Promise<Post[]> {
  const q = query(
    collection(db, POSTS_COLLECTION),
    where("status", "==", "published"),
    orderBy("publishedAt", "desc"),
    limit(limitCount)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Post));
}

// ── Fetch all posts (admin) ───────────────────────────────────
export async function getAllPosts(): Promise<Post[]> {
  const q = query(
    collection(db, POSTS_COLLECTION),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Post));
}

// ── Fetch single post by slug ─────────────────────────────────
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const q = query(
    collection(db, POSTS_COLLECTION),
    where("slug", "==", slug),
    limit(1)
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() } as Post;
}

// ── Fetch single post by ID ───────────────────────────────────
export async function getPostById(id: string): Promise<Post | null> {
  const snap = await getDoc(doc(db, POSTS_COLLECTION, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Post;
}

// ── Create post ───────────────────────────────────────────────
export async function createPost(input: PostInput): Promise<string> {
  const now = serverTimestamp();
  const ref = await addDoc(collection(db, POSTS_COLLECTION), {
    ...input,
    slug: input.slug || generateSlug(input.title),
    readTime: estimateReadTime(input.content),
    views: 0,
    reads: 0,
    createdAt: now,
    updatedAt: now,
    publishedAt: input.status === "published" ? now : null,
  });
  return ref.id;
}

// ── Update post ───────────────────────────────────────────────
export async function updatePost(
  id: string,
  input: Partial<PostInput>
): Promise<void> {
  const updates: Record<string, unknown> = {
    ...input,
    updatedAt: serverTimestamp(),
  };
  if (input.content) {
    updates.readTime = estimateReadTime(input.content);
  }
  if (input.status === "published") {
    // Only set publishedAt first time
    const existing = await getPostById(id);
    if (!existing?.publishedAt) {
      updates.publishedAt = serverTimestamp();
    }
  }
  await updateDoc(doc(db, POSTS_COLLECTION, id), updates);
}

// ── Delete post ───────────────────────────────────────────────
export async function deletePost(id: string): Promise<void> {
  await deleteDoc(doc(db, POSTS_COLLECTION, id));
}

// ── Increment view count ──────────────────────────────────────
export async function incrementViews(id: string): Promise<void> {
  await updateDoc(doc(db, POSTS_COLLECTION, id), {
    views: increment(1),
  });
}

// ── Increment read count ──────────────────────────────────────
export async function incrementReads(id: string): Promise<void> {
  await updateDoc(doc(db, POSTS_COLLECTION, id), {
    reads: increment(1),
  });
}

// ── Fetch posts by category ───────────────────────────────────
export async function getPostsByCategory(category: string): Promise<Post[]> {
  const q = query(
    collection(db, POSTS_COLLECTION),
    where("status", "==", "published"),
    where("category", "==", category),
    orderBy("publishedAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Post));
}

// ── Format Firestore date ─────────────────────────────────────
export function formatDate(date: Timestamp | Date | undefined): string {
  if (!date) return "";
  const d = date instanceof Timestamp ? date.toDate() : date;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
