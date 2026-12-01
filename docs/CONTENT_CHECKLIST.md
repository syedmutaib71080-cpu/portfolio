# Owner Content & Asset Checklist — Syed Mutaib Portfolio

This checklist documents every placeholder or empty section currently in the portfolio so you can supply verified copy, links, and media without fabricating any details.

---

## 1. LocalFit (Primary Featured Project)
- **Files:** `lib/data/localfit.ts` (or `/admin/projects` once Supabase is live)
- **Needed:**
  - [ ] **Short summary** (1–2 sentences for homepage & archive)
  - [ ] **Detailed overview** (what LocalFit is and who it serves)
  - [ ] **Problem statement** (the core user need LocalFit addresses)
  - [ ] **Approach & decisions** (how you built it and key product/architecture choices)
  - [ ] **Verified technology stack** (e.g., frameworks, APIs, database)
  - [ ] **Challenges & current status** (honest status: e.g. `In progress`, `Live`, `Prototype`)
  - [ ] **Links:** Live URL (if deployed) and GitHub repository URL (if public)
  - [ ] **Media Assets (PNG/WebP/AVIF, `≤ 5 MB`, recommended `1600×1000`):**
    - `01` Product introduction / main desktop screen
    - `02` Core user workflow screen
    - `03` Mobile / responsive view

---

## 2. TableVision AI
- **Files:** `lib/data/projects.ts` (or `/admin/projects`)
- **Needed:**
  - [ ] **Short summary & detailed overview**
  - [ ] **Problem statement & technical approach**
  - [ ] **Verified technology stack & challenges**
  - [ ] **Current status & project date**
  - [ ] **Cover screenshot** (`1600×1000` PNG/WebP) and Live / GitHub URLs (if available)

---

## 3. Websites & Experiments (`/websites`)
- **Files:** `lib/data/websites.ts` (or `/admin/websites`)
- **Status:** Currently `[]` (honest empty state).
- **Needed (per website actually built):**
  - [ ] Website name & 1–2 sentence description
  - [ ] Client or project context (only if confirmed)
  - [ ] Live URL & technology stack
  - [ ] Preview screenshot (`1600×1000` PNG/WebP)
- **Needed (per experiment, if any):**
  - [ ] Title, kind (`AI experiment` / `Technical exploration` / `Prototype`), description, status, and optional URL/repo

---

## 4. About & Skills (`/about`)
- **Files:** `lib/data/about.ts` (or `/admin/profile` & `/admin/skills`)
- **Needed:**
  - [ ] **Personal Journey Narrative:** 2–3 authentic paragraphs on how you started learning, what you've built, and your focus on AI/software/products (per brief interview requirement).
  - [ ] **Skills List:** Verified tools, languages, and frameworks grouped by category (with optional text labels like `Primary` or `Exploring` — no percentages).

---

## 5. Contact & Social Links (`/contact`)
- **Files:** `lib/data/contact.ts` (or `/admin/profile`)
- **Needed:**
  - [ ] **WhatsApp:** Verified phone number (E.164 digits) or `https://wa.me/...` link
  - [ ] **Instagram:** Verified `@handle` and `https://instagram.com/...` URL
  - [ ] **Email (optional):** Verified direct contact email

---

## How to Deliver Assets
1. **Before Supabase provisioning:** Place optimized PNG/WebP/AVIF images in `public/images/<project>/` and update `lib/data/*.ts`, or paste the details in chat and I can integrate them cleanly.
2. **After Supabase provisioning:** Upload images directly in `/admin/media` and enter copy/links in `/admin/projects`, `/admin/websites`, `/admin/skills`, and `/admin/profile`.
