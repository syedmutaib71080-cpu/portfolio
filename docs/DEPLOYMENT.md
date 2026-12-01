# Deployment & Rollback Guide — Atelier Portfolio

> **Recommended Platform:** **Vercel (Hobby / Free Tier)** — native zero-config support for Next.js 15 App Router, `next/image` WebP/AVIF optimization, Middleware, and instant immutable rollbacks with $0 hosting cost.

---

## 1. Environment Configuration (Required vs. Optional CMS)

### Public Launch (Required / Recommended)
| Variable | Required? | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Set to `https://<your-project>.vercel.app` (or custom domain later). If omitted on Vercel, `lib/site-url.ts` automatically falls back to `https://$VERCEL_PROJECT_PRODUCTION_URL` / `https://$VERCEL_URL` instead of `localhost`. |

### Private CMS (Optional — Isolated Future Task)
The public portfolio renders cleanly from `lib/data/*.ts` without Supabase. Only add these when provisioning the private CMS later (see `docs/DEPLOYMENT_CHECKLIST.md`):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `ADMIN_EMAIL` *(Server-only — never prefix with `NEXT_PUBLIC_`)*

---

## 2. Manual Deployment Steps (Owner Action Required)

Because no Vercel CLI session or Git remote is authenticated in this workspace:

1. **Commit Phase 17–21 Changes Locally:**
   ```bash
   git add app components docs lib public
   git commit -m "feat: atelier dark world, screenshots, and launch prep"
   ```
   *(Review `git status` first to ensure no `.env*` files are included; `portfolio_assets/` can stay local or be excluded.)*

2. **Push to a Private or Public GitHub Repository:**
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

3. **Deploy on Vercel Free Tier:**
   - Sign in at [vercel.com](https://vercel.com) with GitHub.
   - Click **Add New → Project** and import `<repo-name>`.
   - Verify settings:
     - **Framework Preset:** Next.js
     - **Build Command:** `npm run build`
     - **Install Command:** `npm install`
   - Deploy on the free **Hobby** plan (temporary `*.vercel.app` URL, automatic HTTPS).
   - *(Optional)* Set `NEXT_PUBLIC_SITE_URL` to the assigned `https://<project>.vercel.app` URL and redeploy once so canonical/Open Graph tags match the exact production URL.

---

## 3. Post-Deploy Verification (Run Against Live URL)
```bash
SERVER_URL="https://<your-project>.vercel.app" npm run test:security
```
Also verify in a browser across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`):
- `/`, `/work`, `/work/localfit`, `/work/tablevision-ai`, `/websites`, `/about`, `/contact`, `/robots.txt`, `/sitemap.xml`, `/icon.svg`, and a `404` route.
- WebGL 3D sculpture rendering, all 7 WebP screenshots, external Netlify demo links, `0` console/network errors, and `0` horizontal overflow.

---

## 4. Rollback Procedure
- In **Vercel Dashboard → Deployments**, select the previous healthy deployment, open the `...` menu, and click **Instant Rollback** (or revert the commit in Git and push to `main`).
