# Project Status — Syed Mutaib Portfolio

## Current Phase
- **Phases 0–20.3:** COMPLETE
- **Phase 21: Atelier Public Deployment & Launch** — **Prepared & Verified Locally; Not Deployed (awaiting owner GitHub/Vercel authorization)**
- **Deployment Platform:** **Vercel Hobby (Free Tier)** *(recommended)*
- **Deployment Status:** **Not deployed / not provisioned**
- **Public URL:** **None yet** *(pending owner Git push & Vercel import)*

## Phase 21: Launch Preparation & Production Readiness
- **Canonical / Sitemap URL Resolution (`lib/site-url.ts`, `app/layout.tsx`, `app/sitemap.ts`):**
  - Added `getPublicSiteUrl()` resolving `NEXT_PUBLIC_SITE_URL` → `https://$VERCEL_PROJECT_PRODUCTION_URL` → `https://$VERCEL_URL` → `http://localhost:3000`.
  - Ensures temporary `*.vercel.app` deployments emit valid `https://` canonical, Open Graph, JSON-LD, and sitemap URLs even before a custom domain or `NEXT_PUBLIC_SITE_URL` is configured.
- **Deployment & Rollback Runbook (`docs/DEPLOYMENT.md`):**
  - Documented Vercel Free Tier (Hobby) setup, required public env (`NEXT_PUBLIC_SITE_URL`) vs. optional isolated CMS env (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `ADMIN_EMAIL`), manual Git + Vercel steps, post-deploy verification, and Instant Rollback.
- **CMS Isolation:**
  - Public routes (`/`, `/work`, `/work/[slug]`, `/websites`, `/about`, `/contact`) read from `lib/data/cms-public.ts` with automatic static fallback to `lib/data/*.ts` when Supabase is unconfigured.
  - Admin routes fail closed without Supabase/admin session (`307` → `/admin/login`, `401` on `/api/admin/upload`).
- **Git & Secrets Audit:**
  - Branch `main` at baseline commit `6a9851c` (`chore: initial portfolio baseline (phases 0-16)`) with Phase 17–21 changes ready to commit; no Git remote configured; no `.env` or `.env.local` committed; `.gitignore` excludes `.env*`, `.next/`, `.vercel/`, `*.pem`, `*.key`.

## Verification Results (Executed after Final Edit)
- `npm run typecheck` (`tsc --noEmit`): **PASS** (0 errors)
- `npm run lint` (`next lint`): **PASS** (0 warnings, 0 errors)
- Clean `npm run build` (after removing `.next`): **PASS** (all 22 routes built; `/` `132 kB` First Load JS; `/work/localfit` & `/work/tablevision-ai` SSG; `/robots.txt`, `/sitemap.xml`, `/icon.svg` included)
- `npm run test:security` (`SERVER_URL=http://localhost:3000` against `npm run start`): **PASS** (unit validation checks + all 16 live HTTP security, header, route, `/robots.txt`, and `/sitemap.xml` checks)
- `http://localhost:3000/icon.svg`: **PASS** (HTTP `200`)

## Remaining Blockers & Owner Actions
1. **Owner Authorization / Hosting Setup (Deployment Blocker):**
   - No `vercel` CLI session or Git remote is configured in this workspace. Commit Phase 17–21 changes, push `main` to GitHub, and import the repo into Vercel Hobby Free Tier per `docs/DEPLOYMENT.md`.
2. **Optional Owner Content / CMS Follow-ups (Non-blocking for public launch):**
   - Verify WhatsApp/Instagram handles (`/contact`), LocalFit tech stack & live/GitHub URLs, and optional Skills (`/about`) in `docs/OWNER_REVIEW.md`.
   - Provision Supabase + set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `ADMIN_EMAIL` later only if/when activating the private `/admin` CMS.

## Final Launch Readiness
- **Static Public Launch Readiness:** **~99%** (codebase, assets, SEO routes, security headers, and `docs/DEPLOYMENT.md` are verified; only owner GitHub push + Vercel import remain).
- **CMS-Backed Production Readiness:** **~80%** (admin routes fail closed and static fallback works; live Supabase provisioning/RLS/storage deferred per Phase 21 scope).
