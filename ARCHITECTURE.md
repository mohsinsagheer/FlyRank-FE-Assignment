# Architecture — ShopAI Frontend

> **Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS  
> **Pattern:** MVVM-Inspired (Model → ViewModel / Lib → View / Components)

---

## Architectural Layers

```
┌─────────────────────────────────────────────────────────────────┐
│  VIEW LAYER  (src/app/**/page.tsx, layout.tsx)                  │
│  Next.js App Router pages – Server Components by default        │
│  Responsible for: layout, metadata, accessibility, SEO          │
├─────────────────────────────────────────────────────────────────┤
│  COMPONENT LAYER  (src/components/**)                           │
│  Reusable UI components (Tailwind + typed props)                │
│  Server Components: Footer, Card, Container, Badge              │
│  Client Components: Navbar, Button, ErrorBoundary, forms        │
├─────────────────────────────────────────────────────────────────┤
│  LIB LAYER  (src/lib/**)                                        │
│  Data fetching, transformations, business logic helpers         │
│  Pure TypeScript – no React imports                             │
│  e.g. fetchHealth(), fetchProducts(), formatCurrency()          │
├─────────────────────────────────────────────────────────────────┤
│  INFRASTRUCTURE                                                  │
│  Environment variables (.env.local)                             │
│  Next.js config (next.config.mjs)                               │
│  Tailwind tokens (tailwind.config.ts)                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## Server vs Client Components

| Component | Type | Reason |
|-----------|------|--------|
| `layout.tsx` | Server | Metadata, font, static shell |
| `page.tsx` (most) | Server | Data fetch, SEO, no browser API |
| `Navbar.tsx` | **Client** | `usePathname`, `useState` (mobile toggle) |
| `Footer.tsx` | Server | Static links |
| `Button.tsx` | Server (default) | Pure UI, no hooks |
| `ErrorBoundary.tsx` | **Client** | `componentDidCatch` lifecycle |
| `checkout/page.tsx` | **Client** | Multi-step state machine |
| `profile/page.tsx` | **Client** | Tab state, inline editing |
| `auth/login/page.tsx` | **Client** | Form submission, loading state |

**Rule of thumb:** Start with a Server Component. Add `'use client'` only when you need `useState`, `useEffect`, browser APIs, or event handlers.

---

## Data Flow

```
User Request
    │
    ▼
Next.js Router (App Router)
    │
    ├─► Server Component page
    │       │
    │       ├─► src/lib/*.ts (fetch / transform data)
    │       │       │
    │       │       └─► External API / Mock
    │       │
    │       └─► Render → HTML streamed to browser
    │
    └─► Client Component (if 'use client')
            │
            └─► React state + event handlers
```

---

## Folder Conventions

```
src/
├── app/
│   ├── (route-group)/          # Optional grouping without URL impact
│   ├── [param]/                # Dynamic segments
│   ├── layout.tsx              # Shared layout (persistent across navigations)
│   ├── loading.tsx             # Streaming fallback
│   ├── error.tsx               # Error boundary (must be 'use client')
│   └── not-found.tsx           # 404 (Server Component)
│
├── components/
│   ├── layout/                 # Navbar, Footer, Sidebar
│   └── ui/                     # Atomic/generic UI primitives
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Container.tsx
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       └── Badge.tsx
│
└── lib/
    ├── health.ts               # Health service
    └── (future: products.ts, cart.ts, auth.ts, …)
```

---

## Tailwind Design Token Strategy

All tokens are defined in `tailwind.config.ts` under `theme.extend` and mirrored as CSS custom properties in `globals.css`.

### Token Naming

| Category | Convention | Example |
|----------|-----------|---------|
| Colors | `{name}-{shade}` | `primary-600`, `secondary-200` |
| Radius | `rounded-{size}` | `rounded-lg`, `rounded-2xl` |
| Shadow | `shadow-{name}` | `shadow-md`, `shadow-glow-primary` |
| Animation | `animate-{name}` | `animate-fade-in`, `animate-shimmer` |
| Gradient | `bg-{name}-gradient` | `bg-hero-gradient` |

### Component Classes (globals.css)

Shared multi-utility patterns are extracted into `@layer components`:

```css
.glass         { /* glass morphism */ }
.gradient-text { /* gradient fill text */ }
.skeleton      { /* shimmer placeholder */ }
.section       { /* page section spacing */ }
.badge         { /* pill label */ }
```

---

## Path Aliases (tsconfig.json)

| Alias | Resolves To |
|-------|------------|
| `@/*` | `src/*` |

Example: `import Button from '@/components/ui/Button'`

---

## SEO Conventions

Every page must export a `metadata` object:

```ts
export const metadata: Metadata = {
  title: 'Page Title',
  description: '…',
  openGraph: { … },
};
```

Dynamic pages use `generateMetadata()` for param-based titles.

---

## Phase 4 Extension Points

When adding the AI layer, follow these patterns:

1. **New lib service** → `src/lib/ai.ts` (pure TypeScript, no React)
2. **API calls** → Server Component data fetches using `fetch()` with Next.js caching options
3. **Client interaction** → Wrap in a Client Component, keep AI logic in lib
4. **Environment** → Add new keys to `.env.example` and document them
