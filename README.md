# SiteForge AI

An AI-powered website builder SaaS. Describe a website in plain language, generate a professional
multi-section site, edit it conversationally, preview across devices, save projects, publish to a
public URL, and export the source as a ZIP.

> **Demo mode is enabled by default.** The app runs immediately with no Supabase or Gemini
> credentials. Generated sites are clearly labeled as demo content. Provide credentials and turn
> demo mode off to use real Supabase auth + Google Gemini.

---

## 1. What's included

| Area | Details |
|------|---------|
| Public site | Landing, Features, Pricing, Login, Register, Documentation, Privacy, Terms |
| App shell | Dashboard, New project, AI editor, Account settings, Subscription & credits |
| AI engine | Server-side provider abstraction (Gemini + demo mock). Strict Zod schema validation. Allowlisted component registry only. No arbitrary code execution. |
| Website library | Navbar, Hero, About, Services, Features, Products, Pricing, Testimonials, Gallery, Team, Statistics, FAQ, Contact, CTA, Footer |
| Templates | Restaurant, Fitness gym, Coaching institute, Portfolio, Agency, SaaS startup, Salon, Real estate |
| Editor | Conversational AI chat, add/remove/reorder sections, theme colors, typography, desktop/tablet/mobile previews, autosave, publish, export |
| Publishing | Unique slugs at `/s/<slug>`, SEO metadata, unpublish, owner-only controls, custom 404 |
| Export | Real downloadable ZIP with `index.html`, `style.css`, `script.js`, `README.md` — no secrets |
| Credits | Server-side atomic credit spending (Postgres function in production, guarded in demo). Plans: Free / Pro / Business |
| Payments | Provider interface with a working **demo checkout**. Stripe/Razorpay adapters are future work. All plans are demo-only. |
| Database | Supabase migrations with RLS, ownership policies, indexes, triggers and version history |
| Security | Server-side API keys, Zod validation, rate/credit limits, ownership checks, safe URL/image validation, XSS-safe rendering, no `NEXT_PUBLIC` secrets |

---

## 2. Quick start (Windows 11)

### Prerequisites
- Node.js 18.18+ (Node 20/22 LTS recommended) — `node --version`
- npm 9+ — `npm --version`
- Git — `git --version`

### Steps
```powershell
cd "C:\Users\kadup\OneDrive\Documents\Default Project\siteforge-ai"
npm install
copy .env.example .env.local
# .env.local already ships with DEMO_MODE=true for a zero-config start
npm run dev
```

Open **http://localhost:3000** in your browser.

Because demo mode is on, you can browse straight into `/dashboard`, create a project,
generate a site, publish it, and export it without signing in.

### Verify a production build
```powershell
npm run build
npm run start
```

---

## 3. Environment configuration

Copy `.env.example` → `.env.local` and fill in real values when leaving demo mode.

| Variable | Purpose | Browser-safe? |
|----------|---------|---------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes (anon) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key (RLS enforced) | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin key (bypasses RLS) | **No — server only** |
| `GEMINI_API_KEY` | Google Gemini API key | **No — server only** |
| `APP_URL` | Public base URL for publish links / redirects | Yes |
| `DEMO_MODE` | `true` = local demo (no external services) | Server + `NEXT_PUBLIC_DEMO_MODE` |
| `NEXT_PUBLIC_DEMO_MODE` | Client copy of the demo flag | Yes |

**Never** put service-role keys or Gemini keys in `NEXT_PUBLIC_*` variables. They are read only in
`src/lib/supabase/server.ts` and `src/lib/ai/gemini.ts`, which execute on the server.

---

## 4. Configure Supabase (to leave demo mode)

1. Create a free project at https://supabase.com.
2. In **Project Settings → API**, copy the Project URL, anon key and service-role key.
3. In the Supabase **SQL Editor**, paste and run:
   `supabase/migrations/001_initial_schema.sql`
4. Enable email auth in **Authentication → Providers → Email**.
5. Set the site URL to your `APP_URL`.
6. Put the values into `.env.local` and set:
   ```env
   DEMO_MODE=false
   NEXT_PUBLIC_DEMO_MODE=false
   ```
7. Restart the dev server. The `proxy.ts` request proxy now enforces auth for the app shell,
   and all database access is governed by Row Level Security.

### Database highlights
- `handle_new_user()` trigger provisions a profile, 2 free credits and a free subscription.
- `spend_credit(user_id, amount)` uses `SELECT ... FOR UPDATE` to make credit spending atomic.
- `published_sites.slug` is unique and regex-constrained to lowercase letters/numbers/hyphens.
- Every table has RLS policies that restrict rows to their owner; published sites are readable by anyone when `published = true`.

---

## 5. Configure Google Gemini (to leave demo mode)

1. Get an API key from https://makersuite.google.com/app/apikey.
2. Add it to `.env.local`:
   ```env
   GEMINI_API_KEY=your-real-key
   ```
3. Set `DEMO_MODE=false` and restart.

`src/lib/ai/gemini.ts` requests strict JSON from `gemini-2.0-flash`, parses it defensively, and
validates it with the Zod `websiteSchema`. Invalid or unsupported components are rejected before
anything is saved or rendered. To add another provider later, extend the `AIProvider` abstract
class in `src/lib/ai/provider.ts` and register it in `src/lib/ai/generate.ts`.

---

## 6. Payments / monetization

Plans are **demo-only** — no real money is charged. `src/lib/payments/provider.ts` defines a
`PaymentProvider` interface with `createCheckout()` and `verifyPayment()`. The bundled
`DemoPaymentProvider` simulates checkout (`/checkout/demo`) and grants credits on verification.

To go live, implement the interface for Stripe or Razorpay using server-only secrets, verify
webhook signatures server-side before granting credits, and register the provider in
`src/lib/payments/index.ts`. Never trust a client-supplied payment status.

---

## 7. Testing report

Commands run during development:

| Check | Command | Result |
|-------|---------|--------|
| Type checking | `npx tsc --noEmit` | Passed |
| Lint | `npm run lint` | Runs (warnings only) |
| Production build | `npm run build` | Passed (27 routes) |
| Public pages | `curl / , /features, /pricing, /login, /register, /docs, /privacy, /terms` | 200 |
| Auth shell | `curl /dashboard, /new, /account, /subscription, /editor/<id>` | 200 in demo mode; 307 → `/login` when Supabase configured |
| Generate | `POST /api/generate` | Returns validated definition + saved project (demo template) |
| List / get | `GET /api/projects`, `/api/projects/:id` | 200 |
| Edit | `POST /api/edit` | Returns updated version, preserves content |
| Publish | `POST /api/publish` | Unique slug |
| Public render | `GET /s/:slug` | 200, HTML contains generated sections |
| Export | `GET /api/export/:id` | `application/zip`, 4 files |
| Credits | `POST /api/checkout` + `POST /api/checkout/verify` | Credits granted server-side |

Manual UI checks to perform in a browser: landing CTAs, register → generate → editor flow,
theme color changes, section add/remove/reorder, device previews, publish link in a new tab,
ZIP download, subscription demo checkout.

---

## 8. Deployment

### Vercel / standard Node hosting (recommended)
- Framework preset: Next.js.
- Set all environment variables in the dashboard (set `DEMO_MODE=false` for production data).
- Deploy the repository. API routes and the request proxy require a Node.js server runtime.

### Cloudflare Pages
Cloudflare Pages **static export is not supported** by this app because it uses server-side API
routes, a request proxy, and server-rendered published pages. Running on Cloudflare requires a
backend runtime that supports Node.js (e.g. Cloudflare Workers with Node compatibility via the
Next.js adapter) — verify current adapter support before deploying. Do not assume a free static
host can run the backend. A separate static host is only suitable for the **exported ZIP**
output (`index.html`/`style.css`/`script.js`), not the full application.

### Self-hosting
`npm run build && npm run start` behind a reverse proxy. Ensure the Node process is persistent
so demo-mode in-memory state and auth cookies behave predictably. For multi-instance deployments,
use Supabase (demo in-memory storage is per-process only).

---

## 9. Known limitations

- **Demo mode is in-memory**: projects reset when the dev server restarts and are not shared across multiple server instances. Use Supabase for persistence.
- **Demo generation uses fixed templates** matched by keywords, not a live LLM. Real generation requires `GEMINI_API_KEY` and `DEMO_MODE=false`.
- **Payments are simulated**: no real charges, subscriptions or invoicing.
- **No custom domains yet**: published sites live under `/s/<slug>` (custom domains are designed for later).
- **Image URLs**: generated images must be http(s) URLs; remote hosts must be allowed in `images.remotePatterns` (Unsplash is preconfigured).
- **Editor text editing** is primarily conversational + section management; granular inline WYSIWYG text editing is a future enhancement.
- **Version history UI**: `project_versions` table and schema exist; a full version-restore UI is future work.

---

## 10. Next development recommendations

1. Add Stripe/Razorpay provider with signed webhook verification and real subscriptions.
2. Add a visual WYSIWYG text editor with select-and-edit on the preview.
3. Expose `project_versions` in the editor with preview + restore.
4. Add image upload to Supabase Storage with type/size restrictions.
5. Add custom domains with DNS verification and per-domain TLS.
6. Add team/client workspaces and roles for Business plans.
7. Add rate limiting backed by a shared store (Redis/Upstash) for multi-instance deployments.
8. Expand automated tests (Playwright E2E + Vitest unit tests for schema and export).

---

## 11. Project structure

```
src/
  app/
    (app)/               authenticated app shell + pages
    api/                 server-side REST endpoints (auth, generate, edit, projects, publish, export, checkout, usage)
    checkout/demo/       demo payment confirmation
    s/[slug]/            published public website renderer
    page.tsx             landing page
  components/
    ui/                  primitive UI components
    marketing/           public navbar/footer
    website/             allowlisted renderable website components + registry + renderer
    editor/              editor shell, chat, panels, toolbar, previews
  lib/
    ai/                  provider abstraction, Gemini, demo mock, orchestration
    demo/                in-memory demo storage (globalThis-backed)
    payments/            payment provider abstraction + demo provider
    schemas/             Zod website definition schema
    supabase/            browser, server/admin, proxy helpers
  proxy.ts               Next.js 16 request proxy (auth enforcement)
supabase/migrations/     SQL schema + RLS
.env.example             environment template
```
