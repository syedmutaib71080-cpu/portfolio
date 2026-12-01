# Deployment Readiness & Launch Checklist — Syed Mutaib Portfolio

> **Authorization Status:** **NOT AUTHORIZED TO DEPLOY.** No external accounts, Supabase projects, DNS records, or hosting environments have been provisioned. This document is the practical launch & verification guide for when you explicitly authorize deployment.

---

## 1. Environment Variables & Secret Handling

Configure these in **Vercel Project Settings → Environment Variables** (and locally in `.env.local`, which is gitignored):

| Variable | Scope | Visibility | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production / Preview | Public | Canonical base URL for `metadataBase`, Open Graph, and `sitemap.xml` |
| `NEXT_PUBLIC_SUPABASE_URL` | Production / Preview / Dev | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production / Preview / Dev | Public (protected by RLS) | Supabase anonymous key |
| `ADMIN_EMAIL` | Production / Preview / Dev | **Server-only (NEVER `NEXT_PUBLIC_`)** | Exact lowercase email allowed to access `/admin/*` and `/api/admin/*` |

**Rules:**
- Never commit `.env.local` or any real keys to Git.
- `SUPABASE_SERVICE_ROLE_KEY` is **not required** by this codebase and should **not** be added to Vercel unless a future server-only script requires it.

---

## 2. Supabase Provisioning, Schema & Admin Bootstrap

1. **Create Supabase Project:** Provision a new Supabase project in your chosen region.
2. **Disable Public Registration:**
   - Go to **Authentication → Providers → Email** (and Signups settings) and **disable "Allow new users to sign up"**.
3. **Run Migration & RLS Policies:**
   - Open **SQL Editor** and execute `supabase/migrations/001_initial_cms.sql`.
   - Confirm all 5 tables (`site_profile`, `projects`, `websites`, `experiments`, `skills`) have RLS enabled, and the `portfolio-media` Storage bucket exists (`5 MB` limit; `image/png`, `image/jpeg`, `image/webp`, `image/avif`).
4. **Create & Bootstrap the Single Admin User:**
   - In **Authentication → Users**, create the owner account using the exact email set in `ADMIN_EMAIL` (with a strong unique password and email confirmed).
   - In **SQL Editor**, grant the `admin` role claim required by both `public.is_portfolio_admin()` RLS and `checkAdminAuth()`:
     ```sql
     update auth.users
     set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
     where lower(email) = lower('your-admin-email@example.com');
     ```

---

## 3. Hosting, Build, Domain & Recovery (Vercel)

- **Framework Preset:** Next.js
- **Build Command:** `npm run build`
- **Install Command:** `npm install`
- **Node.js Version:** `22.x` LTS (or `24.x` / `26.x`)
- **Domain & HTTPS:**
  - Add your custom domain in **Vercel → Domains** and configure the `A` / `CNAME` DNS records at your registrar.
  - Wait for automatic TLS/HTTPS certificate issuance and set `NEXT_PUBLIC_SITE_URL` to `https://<your-domain>`.
- **Backups & Rollback:**
  - **App Rollback:** Use Vercel's **Instant Rollback** to any previous immutable deployment.
  - **Database Backups:** Enable Supabase scheduled backups (daily automated backups on Pro, or manual `pg_dump` exports on Free tier before major schema/content changes).

---

## 4. Locally Verified vs. Externally Unverified

### Locally Verified (Pre-Deploy)
- `npm run typecheck`, `npm run lint`, and `npm run build` (21 routes, zero WebGL bundle, `107–133 kB` public First Load JS).
- Unit validation (`isSafeUrl`, Zod schemas, PNG/JPEG/WebP/AVIF magic-byte checks, HTML-spoof rejection).
- Live HTTP security boundaries (`307` redirect on unauthenticated `/admin/*`, `401` on `/api/admin/upload`, `X-Robots-Tag: noindex, nofollow`, `Cache-Control: no-store`, security headers, `/robots.txt`, `/sitemap.xml`).
- Desktop (`1440×900`) & Mobile (`390×844`) responsive UX, zero console errors, keyboard navigation, and WAI-ARIA roving tab focus.

### Externally Unverified (Blocked Until Live Provisioning)
- Live Supabase sign-in & session cookie refresh in production.
- Live PostgreSQL RLS enforcement (verifying non-admin JWTs cannot mutate data and `anon` cannot read draft projects).
- Live authenticated CRUD round-trips (`/admin/projects`, `/admin/websites`, `/admin/skills`, `/admin/profile`) and `revalidatePath()` propagation to public routes.
- Live image upload & deletion in Supabase Storage (`portfolio-media`).

---

## 5. Post-Deployment Verification Checklist

Run these checks immediately after deploying to production:

1. **Unauthenticated Security Boundaries:**
   - `GET https://<domain>/admin` → `307` redirect to `/admin/login` with `X-Robots-Tag: noindex, nofollow`.
   - `POST https://<domain>/api/admin/upload` → `401 Unauthorized`.
   - Confirm `/admin/login` has no signup/registration option.
2. **Authentication & RLS:**
   - Sign in with `ADMIN_EMAIL` at `/admin/login` → lands on `/admin` Overview.
   - Attempt sign-in with an invalid password or non-allowlisted email → rejected with generic error.
3. **CMS CRUD & Public Revalidation:**
   - Create a draft project (`is_published = false`) → verify it does **not** appear on `/work` or `/sitemap.xml`.
   - Publish the project (`is_published = true`) → verify it appears on `/work` and `/work/<slug>`.
   - Update `Profile & Home` (About, WhatsApp, Instagram) → verify `/`, `/about`, and `/contact` update.
4. **Media Upload Security:**
   - Upload a valid PNG/WebP (`≤ 5 MB`) in `/admin/media` → verify preview and public URL load cleanly.
   - Attempt uploading a renamed `.html` file as `.png` → verify `400` rejection.
5. **SEO, Headers & Performance:**
   - Check `https://<domain>/robots.txt` and `https://<domain>/sitemap.xml` return `200` with canonical domain URLs.
   - Verify `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and `Referrer-Policy` headers.
   - Run Lighthouse on `/` and `/work/localfit` (mobile & desktop) to confirm Core Web Vitals and accessibility scores.
