# ShopAI — AI-Powered E-Commerce Capstone

> **Phase 3 (Core Scaffold)** — Next.js 14 App Router · TypeScript · Tailwind CSS

A full-featured e-commerce application scaffold built for the FlyRank Frontend Assignment. AI features are intentionally excluded until Phase 4.

---

## ✨ Features (Phase 3)

- **Next.js 14 App Router** — Server Components by default, Client Components only where needed
- **TypeScript (strict)** — Full type safety across the entire codebase
- **Tailwind CSS** with a rich custom design token system (colors, typography, radius, shadows, animations)
- **Responsive layouts** — Mobile-first, tested at 375 px and 1280 px
- **11 screens** — Home, Products, Product Detail, Cart, Checkout, Orders, Profile, Login, Register, Health, 404
- **`/health` page** — Fetches real service health data with ISR (30 s revalidation)
- **Reusable UI library** — Button, Card, Container, LoadingSpinner, ErrorBoundary, Badge
- **SEO** — Metadata API, Open Graph, Twitter cards on every page
- **Loading / Error / 404 handling** — Next.js conventions (`loading.tsx`, `error.tsx`, `not-found.tsx`)
- **MVVM-inspired architecture** — Views (pages) → Components (UI) → Lib (services/data)

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/your-org/flyrank-fe-assignment.git
cd flyrank-fe-assignment

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local
# Edit .env.local and fill in any required values

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Next.js development server with hot reload |
| `npm run build` | Create optimised production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the entire project |
| `npm run type-check` | Run TypeScript compiler check (no emit) |

---

## 🗂 Project Structure

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (Navbar + Footer)
│   ├── page.tsx                # Home page
│   ├── loading.tsx             # Global loading UI
│   ├── error.tsx               # Global error boundary
│   ├── not-found.tsx           # Custom 404
│   ├── globals.css             # Global styles + Tailwind
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── health/page.tsx         # Real health data (ISR)
│   ├── orders/page.tsx
│   ├── products/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   └── profile/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Client Component (sticky, mobile nav)
│   │   └── Footer.tsx          # Server Component
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Container.tsx
│       ├── ErrorBoundary.tsx
│       └── LoadingSpinner.tsx
└── lib/
    └── health.ts               # Health service (real fetch + mock)
```

---

## 🎨 Design System

All design tokens live in [`tailwind.config.ts`](./tailwind.config.ts) and are mirrored as CSS custom properties in [`globals.css`](./src/app/globals.css).

| Token Group | Examples |
|-------------|---------|
| **Colors** | `primary-{50…950}`, `secondary-{50…950}`, `accent`, `muted`, `border`, `foreground`, `background` |
| **Typography** | `font-sans` (Inter), `font-mono` |
| **Radius** | `rounded-sm` → `rounded-3xl`, `rounded-full` |
| **Shadows** | `shadow-xs` → `shadow-2xl`, `shadow-glow`, `shadow-glow-primary` |
| **Animations** | `animate-fade-in`, `animate-slide-up`, `animate-scale-in`, `animate-shimmer` |
| **Gradients** | `bg-hero-gradient`, `bg-card-gradient` |

---

## 🔐 Environment Variables

Copy `.env.example` to `.env.local` and fill in values:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_VERSION=0.1.0
NEXT_PUBLIC_HEALTH_URL=          # Leave empty to use built-in mock
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=http://localhost:3000
```

> **Never commit `.env.local` or `.env.production`.** Only `.env.example` is version-controlled.

---

## 🏗 Architecture

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for a detailed explanation of the MVVM-inspired layering, component hierarchy, and data flow.

---

## 🚢 Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for step-by-step instructions for deploying to Vercel or Netlify.

---

## 📋 Roadmap

| Phase | Status | Description |
|-------|--------|-------------|
| Phase 1 | ✅ | Project specification & requirements |
| Phase 2 | ✅ | Design system & wireframes |
| Phase 3 | ✅ | Core scaffold (this phase) |
| Phase 4 | 🔜 | AI layer — recommendations, semantic search |
| Phase 5 | 🔜 | Backend integration & real data, Sign up & Login Functions, Authentication |
| Phase 6 | 🔜 | Testing, optimisation & production deploy |
