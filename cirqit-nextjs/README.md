# CirQit Website — Next.js + Firebase SaaS

A production-ready SaaS website for the **CirQit** Python quantum circuit simulator, built with **Next.js 14 App Router**, **Tailwind CSS**, and **Firebase** (Auth + Firestore).

---

## 📁 Project Structure

```
cirqit-nextjs/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── layout.tsx                # Root layout (fonts, providers, Navbar, Ticker)
│   │   ├── page.tsx                  # Home page (/)
│   │   ├── about/page.tsx            # About page (/about)
│   │   ├── contact/page.tsx          # Contact page (/contact)
│   │   ├── privacy/page.tsx          # Privacy policy (/privacy)
│   │   ├── terms/page.tsx            # Terms of service (/terms)
│   │   ├── blog/
│   │   │   ├── page.tsx              # Blog listing (/blog)
│   │   │   └── [slug]/page.tsx       # Blog post detail (/blog/:slug)
│   │   ├── docs/page.tsx             # Documentation (/docs)
│   │   ├── dashboard/page.tsx        # Admin dashboard (/dashboard)
│   │   ├── login/page.tsx            # Login page (/login)
│   │   ├── sitemap.ts                # Auto-generated sitemap
│   │   ├── robots.ts                 # Auto-generated robots.txt
│   │   └── not-found.tsx             # Custom 404 page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx            # Fixed navigation bar
│   │   │   ├── Ticker.tsx            # Scrolling news ticker
│   │   │   └── Footer.tsx            # Site footer
│   │   ├── home/
│   │   │   ├── Hero.tsx              # Hero section with code window
│   │   │   ├── StatsBar.tsx          # Stats (6 backends, 20+ gates…)
│   │   │   ├── Features.tsx          # 9-card feature grid
│   │   │   ├── Backends.tsx          # 6 backend cards
│   │   │   └── InstallSection.tsx    # Install CTA box
│   │   ├── blog/
│   │   │   ├── BlogGrid.tsx          # Blog post card grid
│   │   │   └── BlogPostBody.tsx      # Post body renderer + view/read tracking
│   │   ├── docs/
│   │   │   └── DocsLayout.tsx        # Sidebar + content docs layout
│   │   ├── dashboard/
│   │   │   ├── DashboardClient.tsx   # Admin dashboard with KPIs + post table
│   │   │   └── PostEditor.tsx        # Quill-based post editor
│   │   ├── auth/
│   │   │   └── LoginForm.tsx         # Email + Google sign-in form
│   │   └── ui/
│   │       └── CookieBanner.tsx      # GDPR cookie consent banner
│   │
│   ├── lib/
│   │   ├── firebase.ts               # Firebase client SDK (singleton)
│   │   ├── firebase-admin.ts         # Firebase Admin SDK (server-only)
│   │   ├── auth-context.tsx          # React auth context + provider
│   │   ├── posts.ts                  # Firestore CRUD for blog posts
│   │   └── docs-content.ts           # All documentation content (static)
│   │
│   ├── types/
│   │   └── index.ts                  # TypeScript interfaces (Post, User, etc.)
│   │
│   └── styles/
│       └── globals.css               # Global CSS, design tokens, Quill overrides
│
├── firestore.rules                   # Firestore security rules
├── firestore.indexes.json            # Composite index definitions
├── vercel.json                       # Vercel deployment config + security headers
├── next.config.js                    # Next.js config
├── tailwind.config.ts                # Tailwind config with custom tokens
├── tsconfig.json                     # TypeScript config
├── .env.local.example                # Environment variable template
└── package.json                      # Dependencies
```

---

## 🚀 Quick Setup

### 1. Clone and install

```bash
git clone https://github.com/your-username/cirqit-nextjs.git
cd cirqit-nextjs
npm install
```

### 2. Create Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project: **cirqit-website**
3. Enable **Authentication** → Sign-in methods:
   - Email/Password ✓
   - Google ✓
4. Enable **Firestore Database** → Start in **production mode**
5. Go to **Project Settings** → **General** → copy the **Web App config**

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in your Firebase values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=cirqit-website.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=cirqit-website
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=cirqit-website.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

NEXT_PUBLIC_ADMIN_EMAIL=your-email@gmail.com
NEXT_PUBLIC_SITE_URL=https://cirqit.dev
```

### 4. Set up Firebase Admin SDK (for server-side)

1. Firebase Console → Project Settings → **Service Accounts**
2. Click **Generate new private key** → download JSON
3. Add to `.env.local`:

```env
FIREBASE_ADMIN_PROJECT_ID=cirqit-website
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk@cirqit-website.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY_HERE\n-----END PRIVATE KEY-----\n"
```

### 5. Apply Firestore security rules

```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # select your project
firebase deploy --only firestore:rules,firestore:indexes
```

### 6. Set your account as admin

After signing in to the site once, run this in Firebase Console → Firestore:

```
Collection: users
Document: YOUR_UID
Field: role = "admin"
```

Or use the Firebase Admin SDK in a one-time script:

```js
// scripts/set-admin.js
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccount.json');

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });

admin.firestore()
  .collection('users')
  .doc('YOUR_UID_HERE')
  .set({ role: 'admin' }, { merge: true })
  .then(() => console.log('Admin role set!'));
```

### 7. Run locally

```bash
npm run dev
# → http://localhost:3000
```

---

## ☁️ Deploy to Vercel

### One-click deploy

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repo
4. Add all environment variables from `.env.local` in the Vercel dashboard
5. Click **Deploy**

### Manual CLI deploy

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Set environment variables in Vercel

```bash
vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
vercel env add NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
vercel env add NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
vercel env add NEXT_PUBLIC_FIREBASE_APP_ID
vercel env add FIREBASE_ADMIN_PROJECT_ID
vercel env add FIREBASE_ADMIN_CLIENT_EMAIL
vercel env add FIREBASE_ADMIN_PRIVATE_KEY
vercel env add NEXT_PUBLIC_ADMIN_EMAIL
vercel env add NEXT_PUBLIC_SITE_URL
```

---

## 🔐 Authentication & Security

| Feature | Implementation |
|---------|---------------|
| Auth provider | Firebase Authentication |
| Sign-in methods | Email/Password + Google OAuth |
| Admin guard | `role: "admin"` in Firestore `users` doc |
| Route protection | Client-side redirect in `DashboardClient` |
| Firestore rules | Server-enforced — no write without admin role |
| Password in source | ❌ None — all passwords managed by Firebase |
| Admin panel URL | `/dashboard` — no hidden dots or client-side passwords |
| Security headers | X-Frame-Options, XSS-Protection, CORP via `vercel.json` |

---

## 📝 Blog CMS Workflow

1. Sign in at `/login` with your admin Google account
2. Navigate to `/dashboard`
3. Click **+ New Post** → opens the Quill rich-text editor
4. Write content, set category, tags, excerpt, featured image
5. Click **Publish →** to make it live immediately
6. Published posts appear at `/blog` and `/blog/[slug]`
7. View/read counts are tracked automatically in Firestore

### Post data model (Firestore `posts` collection)

```typescript
{
  id: string,           // Firestore auto-ID
  title: string,
  slug: string,         // URL-friendly, auto-generated from title
  excerpt: string,      // Blog card preview text
  content: string,      // HTML from Quill editor
  category: string,     // e.g. "Tutorial", "Announcement"
  tags: string[],
  status: "draft" | "published",
  emoji: string,        // Fallback icon for blog card
  featuredImage: string, // URL
  thumbnailImage: string,
  authorId: string,     // Firebase UID
  authorName: string,
  views: number,        // Auto-incremented on page load
  reads: number,        // Auto-incremented when reader reaches article end
  readTime: number,     // Minutes (words / 200)
  createdAt: Timestamp,
  updatedAt: Timestamp,
  publishedAt: Timestamp
}
```

---

## 🔍 SEO Features

- **Metadata API** — dynamic `<title>`, `<meta description>`, OG tags per page
- **Canonical URLs** — set on every page
- **Structured data** — Organization schema (global), Article schema (blog posts)
- **Sitemap** — auto-generated at `/sitemap.xml` including all published posts
- **robots.txt** — auto-generated at `/robots.txt`, blocks `/dashboard` and `/api/`
- **ISR** — blog pages revalidate every 60s for fresh content
- **Static generation** — `generateStaticParams` pre-renders published post pages at build time
- **Next.js Image** — optimized images with WebP/AVIF and lazy loading
- **Font optimization** — Google Fonts loaded via `next/font` (no render-blocking)

---

## ⚡ Performance

- **Code splitting** — every page is its own chunk via App Router
- **Dynamic imports** — ReactQuill loaded only on dashboard (not shipped to readers)
- **ISR** — blog listing and post pages cached and regenerated server-side
- **Zero localStorage** — all state in Firebase; no client-side data stores
- **`defer` non-critical JS** — AdSense and analytics deferred via Next.js Script
- **Tailwind CSS** — purged at build time, minimal CSS bundle

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `next@14` | App Router, ISR, Image optimization |
| `firebase@10` | Client Auth + Firestore reads |
| `firebase-admin@12` | Server-side Firestore (sitemap generation) |
| `react-quill@2` | Rich text editor for blog posts |
| `react-hot-toast` | Toast notifications |
| `date-fns` | Date formatting |
| `next/font` | Optimized Google Font loading |

---

## 🗺 Page Routes

| Route | Page | Auth Required |
|-------|------|--------------|
| `/` | Home | No |
| `/blog` | Blog listing | No |
| `/blog/[slug]` | Blog post | No |
| `/docs` | Documentation | No |
| `/about` | About | No |
| `/contact` | Contact | No |
| `/privacy` | Privacy Policy | No |
| `/terms` | Terms of Service | No |
| `/login` | Login | No (redirects if logged in) |
| `/dashboard` | Admin Dashboard | **Admin only** |

---

## 🛠 Adding Google AdSense

1. Get approved at [adsense.google.com](https://adsense.google.com)
2. In `src/app/layout.tsx`, uncomment and replace:

```tsx
<Script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ID"
  crossOrigin="anonymous"
  strategy="afterInteractive"
/>
```

3. Add ad units in blog post pages and between sections using the standard `<ins class="adsbygoogle">` tag.

---

## 📧 Support

- PyPI: [pypi.org/project/cirqit](https://pypi.org/project/cirqit/)
- GitHub: [github.com/hasnain369/cirqit](https://github.com/hasnain369/cirqit)
