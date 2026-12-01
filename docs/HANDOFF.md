# Portfolio Handoff & Operator Guide — Syed Mutaib

## 1. Overview & Selected Creative Direction
- **Direction:** **Atelier — Spatial Drafting Table** (Warm Light architectural surface `#f7f4ee` / `#fdfbf7` / `#efe9df`, charcoal ink `#1f1b16`, `1px` hairline dividers at 8% ink, single ember accent `#b84318`).
- **Craft Standard:** Built with the **Unslop** discipline (`unslop/skills/unslop/SKILL.md`): quiet chrome, `Instrument Serif` display titles + `Instrument Sans` (400–600) + `JetBrains Mono` (`tabular-nums`), `4px` spacing grid, nested border radii, `lucide-react` 16px/1.5-stroke icons, and GPU-composited CSS `perspective` + Framer Motion (`cubic-bezier(0.22, 1, 0.36, 1)`) without WebGL/R3F overhead.

---

## 2. Technology Stack
- **Framework:** Next.js 15 (`15.5.29`, App Router) + React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4 + CSS custom properties (`app/globals.css`)
- **Motion:** Framer Motion (`LazyMotion` + `domAnimation` + `MotionConfig reducedMotion="user"`)
- **Icons:** `lucide-react`
- **Backend / CMS / Auth / Storage:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`) + PostgreSQL RLS (`supabase/migrations/001_initial_cms.sql`)
- **Validation:** `zod` (`lib/validation/cms.ts`)

---

## 3. Public Routes & Private Admin CMS

### Public Portfolio Routes
- `/` (`app/page.tsx`): Asymmetric Atelier hero with `LocalFitHeroStage`, dynamic `01 — Selected index`, and `02 — Journey` / `03 — Direct contact` strip.
- `/work` (`app/work/page.tsx`): Interactive Spatial Ledger (`ProjectLedger`) with category filters and sticky desktop preview stage (keyboard `onFocus` + hover).
- `/work/[slug]` (`app/work/[slug]/page.tsx`): Reusable, adaptable SSG/ISR case-study route (`localfit`, `tablevision-ai`, and any future CMS project).
- `/websites` (`app/websites/page.tsx`): Websites & Experiments showcase (`WebsitesShowcase`) with honest empty states when unpopulated.
- `/about` (`app/about/page.tsx`): Personal journey plate, verified focus areas, and category-grouped `SkillsLedger` (zero percentage bars).
- `/contact` (`app/contact/page.tsx`): Prominent WhatsApp channel plate, Instagram, optional Email, and direct portfolio links (no unnecessary contact form).
- `/design-system` (`app/design-system/page.tsx`): Live design token, typography, spatial plate, and state panel reference.
- `/robots.txt` & `/sitemap.xml`: Crawl rules (blocking `/admin` and `/api/admin/`) and dynamic sitemap.

### Private Admin CMS (`/admin/*`)
- `/admin/login`: Private email + password sign-in only (no public registration).
- `/admin`: Overview of Projects, Websites, and Skills counts.
- `/admin/projects`: Create, edit, delete, reorder, feature, publish/draft, and preview projects.
- `/admin/websites`: Create, edit, delete, reorder, feature, and toggle visibility for websites.
- `/admin/skills`: Create, edit, delete, categorize, reorder, and toggle visibility for skills.
- `/admin/profile`: Edit Name, Homepage Headline/Intro, Featured Project slug, About heading/body, WhatsApp, Instagram, and optional Email.
- `/admin/media`: Upload validated images (`POST /api/admin/upload`, max 5 MB, PNG/JPEG/WebP/AVIF magic-byte verified), copy URLs, and delete objects.

---

## 4. Operating & Extending the Portfolio

### Option A — Via Private Admin CMS (Recommended once Supabase is configured)
1. Provision Supabase and Vercel following `docs/DEPLOYMENT_CHECKLIST.md`.
2. Sign in at `/admin/login` with your `ADMIN_EMAIL` account.
3. Add or edit Projects, Websites, Skills, Profile/About/Contact, and Media directly in `/admin/*`. Mutations call `revalidatePath()` to update public pages immediately.

### Option B — Via Local Static Fallback Files (Before Supabase is configured)
- **Homepage & LocalFit:** `lib/data/home.ts`, `lib/data/localfit.ts`
- **Projects (LocalFit, TableVision AI, future projects):** `lib/data/projects.ts`
- **Websites & Experiments:** `lib/data/websites.ts`
- **About & Skills:** `lib/data/about.ts`
- **Contact & Social Links:** `lib/data/contact.ts`

---

## 5. Local Development Commands
```bash
npm install
npm run dev          # Local dev server (http://localhost:3000)
npm run typecheck    # TypeScript check (tsc --noEmit)
npm run lint         # ESLint (next lint)
npm run build        # Production build (clean .next first if OneDrive locks files)
npm run start        # Production server
npm run test:security # Unit validation (+ live HTTP checks when SERVER_URL is set)
```

---

## 6. Known Limitations & Next Actions
1. **External Infrastructure Not Provisioned:** Supabase project, `.env.local`, and Vercel hosting have not been created (per no-provisioning rule). Authenticated login, live RLS, authenticated CRUD, and Storage uploads must be verified post-provision using `docs/DEPLOYMENT_CHECKLIST.md`.
2. **Placeholder Content:** LocalFit details/screenshots, TableVision AI details, About interview biography, Skills list, and WhatsApp/Instagram handles are intentionally marked `[Placeholder]` or empty until supplied by Syed Mutaib.
3. **Git Initialization:** The workspace is not yet initialized as a Git repository (`git init` can be run whenever you are ready to commit and push).
