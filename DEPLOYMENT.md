# Deployment Guide — ShopAI

---

## Option A — Vercel (Recommended)

Vercel is the official hosting platform for Next.js and supports all App Router features out of the box (Edge Functions, ISR, Image Optimisation, etc.).

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "feat: Phase 3 scaffold"
git remote add origin https://github.com/your-org/flyrank-fe-assignment.git
git push -u origin main
```

### 2. Import on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository** and select your repo
3. Keep all defaults (Vercel auto-detects Next.js)

### 3. Set Environment Variables

In the Vercel project → **Settings → Environment Variables**, add:

| Key | Value | Env |
|-----|-------|-----|
| `NEXT_PUBLIC_APP_URL` | `https://your-app.vercel.app` | Production |
| `NEXT_PUBLIC_APP_VERSION` | `0.1.0` | All |
| `NEXT_PUBLIC_HEALTH_URL` | (leave empty to use mock) | All |
| `NEXT_PUBLIC_API_BASE_URL` | `https://api.yourbackend.com/api` | Production |
| `NEXTAUTH_SECRET` | *(generate with `openssl rand -hex 32`)* | All |
| `NEXTAUTH_URL` | `https://your-app.vercel.app` | Production |

### 4. Deploy

Click **Deploy**. Vercel will:
- Install dependencies
- Run `next build`
- Deploy to a global CDN with automatic preview URLs per branch

### 5. Custom Domain (optional)

Go to **Settings → Domains** and add your domain. Vercel provisions SSL automatically.

---

## Option B — Netlify

### 1. Build Command & Publish Directory

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Publish directory | `.next` |
| Node version | `18` |

### 2. netlify.toml

Create this file in the project root:

```toml
[build]
  command   = "npm run build"
  publish   = ".next"

[build.environment]
  NODE_VERSION = "18"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### 3. Environment Variables

In **Site settings → Environment variables**, add the same keys listed in the Vercel section above.

---

## Option C — Self-hosted (Docker)

### Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "server.js"]
```

Enable standalone output in `next.config.mjs`:

```js
const nextConfig = {
  output: 'standalone',
  // …
};
```

### Build & Run

```bash
docker build -t shopai .
docker run -p 3000:3000 --env-file .env.production shopai
```

---

## CI / CD (GitHub Actions)

```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run build
```

---

## Health Check

After deployment, verify the `/health` route:

```bash
curl https://your-app.vercel.app/health
```

The page fetches real service data every 30 seconds (ISR). Override the endpoint via `NEXT_PUBLIC_HEALTH_URL`.

---

## Performance Checklist

- [ ] All images use `next/image` with explicit `width`/`height`
- [ ] ISR (`revalidate`) is set on data-heavy pages
- [ ] No `force-dynamic` on pages that can be cached
- [ ] Bundle analysed with `@next/bundle-analyzer` before launch
- [ ] Core Web Vitals pass (LCP < 2.5 s, CLS < 0.1, FID < 100 ms)
