import { Timestamp } from "firebase/firestore";

// ── Blog Post ──────────────────────────────────────────────────
export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // HTML from Quill
  category: string;
  tags: string[];
  status: "draft" | "published";
  featuredImage: string;
  thumbnailImage: string;
  emoji: string;
  authorId: string;
  authorName: string;
  views: number;
  reads: number;
  readTime: number; // minutes
  createdAt: Timestamp | Date;
  updatedAt: Timestamp | Date;
  publishedAt?: Timestamp | Date;
}

export type PostInput = Omit<Post, "id" | "views" | "reads" | "createdAt" | "updatedAt">;

// ── Docs ───────────────────────────────────────────────────────
export interface DocSection {
  key: string;
  heading: string;
  content: string;
}

export interface DocGroup {
  title: string;
  items: DocSection[];
}

// ── Analytics ─────────────────────────────────────────────────
export interface AnalyticsStat {
  totalViews: number;
  totalReads: number;
  activeNow: number;
  todayViews: number;
  todayReads: number;
  dailyViews: number[];
  days: string[];
  countries: CountryStat[];
}

export interface CountryStat {
  flag: string;
  name: string;
  pct: number;
}

export interface ActivityItem {
  type: "view" | "read" | "new";
  msg: string;
  time: string;
}

// ── Auth ───────────────────────────────────────────────────────
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: "admin" | "user";
  createdAt: Timestamp | Date;
}

// ── Ticker ────────────────────────────────────────────────────
export interface TickerItem {
  text: string;
  cls: "" | "ti-live" | "ti-gold";
}

// ── Site Settings ─────────────────────────────────────────────
export interface SiteSettings {
  title: string;
  description: string;
  contactEmail: string;
  adsensePubId: string;
  adSlotBanner: string;
  adSlotArticle: string;
  adSlotSidebar: string;
  tickerItems: TickerItem[];
  tickerSpeed: number;
}
