# Syed Mutaib — Portfolio Phase-by-Phase Workflow

> **Read this document before starting work.** This is the master execution guide for Claude Code and other explicitly designated tools. Work one milestone at a time; do not skip phases or treat this as one giant build prompt.

## 0. Mandatory reading and tool workflow

Before acting, read these files completely:
1. `CLAUDE.md` — permanent project rules.
2. `docs/PORTFOLIO_BRIEF.md` — portfolio requirements and decisions.
3. `docs/PROJECT_STATUS.md` — progress, decisions, blockers and next task.
4. `docs/PHASE_PROMPTS.md` — this execution guide and phase prompts.

If a file is missing, report it; do not pretend you read it. Reconcile conflicting instructions explicitly, prioritizing the latest user decision. Inspect the repository and git state before modifying anything.

Use other available tools (design tools, browser, image generation, repository tools, terminal, tests, etc.) only when they materially help and are available/authorized. Be truthful about tool usage and results. Verify artifacts before integrating. Never invent research, tests, screenshots, metrics, content, achievements, project functionality or deployment status. Protect secrets. Do not publish, deploy, provision infrastructure, spend money, change DNS or alter production data without explicit authorization.

### Working rules
- Work one phase/milestone at a time. Do not move on until its exit criteria pass or a blocker is recorded.
- Inspect before changing; plan, implement, verify, review, then update status.
- Keep changes scoped, avoid unnecessary dependencies, and explain important decisions.
- Responsive design, usability, accessibility, reduced motion, performance, security, SEO and maintainability are requirements.
- Preserve existing work. Do not overwrite or delete unfamiliar files without investigation.
- Each phase report includes objective, decisions, completed work, changed files, checks/results, unresolved issues, exit criteria status and next task.
- If blocked, stop and explain. Do not disguise unfinished work as completed.
- After every milestone, update `docs/PROJECT_STATUS.md` factually.

## 1. Creative Direction Override — Push Beyond Generic Portfolio Design

Before building my portfolio, act as an independent creative director and challenge conventional web portfolio patterns.

The requirements describe functionality, but they do not dictate the visual solution. I want you to discover a distinctive visual concept.

### Your creative objective

Create a portfolio that feels like an intentionally designed digital environment rather than a collection of website sections.

The visual experience should combine:
- Spatial composition.
- Depth.
- Typography as a visual element.
- Interactive environments.
- Motion.
- Carefully controlled minimalism.
- Visual storytelling.
- Unexpected but intuitive interactions.

Do not default to the usual developer portfolio structure.

### Reject predictable solutions

Do not automatically use:
- A centered hero with a heading, paragraph and two buttons.
- A standard grid of project cards.
- A conventional sticky navbar with every section listed.
- A dark background with random purple gradients.
- Floating glowing spheres without purpose.
- Generic glass cards.
- Stock AI-generated visual decoration.
- A generic dashboard aesthetic for the public website.
- Identical sections with alternating backgrounds.
- Animation for the sake of animation.

If you find yourself creating something that resembles a typical template, rethink it.

### Explore spatial concepts

Explore at least three genuinely different creative directions before selecting one. For each, describe:
1. The central creative concept.
2. The visual identity.
3. The spatial arrangement.
4. How navigation works.
5. How the visitor discovers projects.
6. How LocalFit becomes the featured project.
7. How animation is used.
8. How the concept works on mobile.
9. Performance risks.
10. Why the design is distinctive.

These should be genuinely different concepts, not three variations of the same layout.

### Spatial interaction

Use spatial UI only when it serves the experience. Explore concepts such as layered spatial environments, depth-based navigation, interactive objects, perspective transitions, spatially arranged projects, cursor-responsive composition, motion-driven transitions and responsive interactive objects. Do not make the website difficult to navigate. Visitors must always understand how to access projects, About and contact.

### Typography

Typography should contribute significantly to the identity. Explore scale, composition, weight, contrast, spatial typography, carefully controlled motion and creative placement. Avoid excessive font combinations. Use typography with intention.

### Featured project — LocalFit

LocalFit should feel like the central featured creation in the opening experience. Do not merely place a screenshot inside a card. Explore a creative way to visually reveal the product. Communicate its identity while remaining minimal, cinematic and readable. Use actual assets and verified information whenever available.

### Motion philosophy

Animation should establish atmosphere, guide attention, communicate transitions, reveal content, reinforce spatial depth and provide meaningful feedback. Avoid overload and support reduced motion appropriately.

### Originality

Do not copy another portfolio or recreate an existing website pixel-for-pixel. Use inspiration only to develop an original concept.

### Design evaluation

Before implementing the selected concept, critically evaluate:
- Does this look like a generic AI-generated portfolio?
- Is the visual concept memorable?
- Is the design language coherent?
- Are spatial interactions meaningful?
- Is the interface intuitive?
- Does the featured project feel important?
- Is the design excessively complicated?
- Does it perform well?
- Does mobile feel intentionally designed?
- Does the design feel credible and personal?

Revise if it fails any test. Creative ambition must not sacrifice usability, performance, maintainability or functionality. Make deliberate decisions; do not follow familiar patterns merely because they are easy to generate.

## PHASE 0 — Repository audit and discovery

**Prompt:** Read all four required documents. Inspect repository structure, framework, packages, git state, existing design/code/content/assets/routes, tests and build state. Identify usable work, missing information, risks, conflicts and blockers. Do not begin major implementation. Ask only essential unanswered questions; document reasonable reversible assumptions. Record baseline checks and update `docs/PROJECT_STATUS.md`.

**Exit gate:** audit and baseline documented, decisions reconciled, risks/inputs identified, status updated and next milestone proposed.

## PHASE 1 — Creative concept exploration

**Prompt:** Follow the Creative Direction Override in full. Produce at least three substantially different concepts, covering all ten required dimensions. Compare originality, credibility, navigation, LocalFit prominence, discovery, accessibility, mobile, performance, complexity and maintainability. Critique them, select and refine the strongest concept, document trade-offs, and present the concept for approval before major implementation.

**Exit gate:** concepts documented, comparison and critique done, selected direction rationale and approval status recorded, status updated.

## PHASE 2 — Architecture and experience blueprint

**Prompt:** Propose and justify the stack and architecture: frontend, language, styling, animation, spatial/3D technology if warranted, content model, project detail pages, CMS, auth/authorization, database/storage, hosting, tests and privacy/analytics if needed. Evaluate performance on mobile/lower-powered devices, accessibility, complexity, security, costs and maintainability. Produce architecture, routes, components, data model, asset pipeline, motion/3D strategy, security plan, realistic performance budgets, test/deployment plans, risks and milestones. Do not implement the whole site yet.

**Exit gate:** blueprint documented, stack/dependencies justified, security/performance/testing plans and risks documented, status updated.

## PHASE 3 — Design system and prototype

**Prompt:** Implement the approved visual foundation: type hierarchy, grid/spatial rules, palette, surfaces, spacing, responsive breakpoints, motion rules, navigation, interaction states, loading/empty/error/fallback states, focus states and reduced-motion alternatives. Prototype core interactions first. Use purposeful original assets, avoid gratuitous effects, test desktop/mobile and critically review against the creative brief.

**Exit gate:** design system and prototype established, responsive and accessibility foundation checked, review weaknesses fixed, status updated.

## PHASE 4 — Homepage and immersive hero

**Prompt:** Build the homepage within the approved concept. Establish identity, concise credible positioning, immersive yet intuitive interaction, LocalFit feature and clear access to projects, About and contact. Avoid a default centered hero layout. Test touch, keyboard, loading/fallback, reduced motion and device/browser resilience. Do not invent content; label placeholders.

**Exit gate:** homepage and core navigation work across desktop/mobile; interaction, accessibility, motion and performance issues checked; status updated.

## PHASE 5 — LocalFit showcase and case study

**Prompt:** Make LocalFit the central featured project. Use actual repository details, documentation, verified features and assets. Do not invent results, users, metrics, capabilities or technologies. Develop a distinctive presentation with visual introduction, real media, walkthrough where feasible, context, actual work/decisions, verified tech, documented challenges, honest status/limitations and appropriate links. Create a data-driven case study if it adds value; avoid a conventional card-only treatment.

**Exit gate:** showcase/case study complete, claims verified, assets/placeholder status clear, responsive/accessibility/performance checked, status updated.

## PHASE 6 — Project archive and detail system

**Prompt:** Build a flexible, data-driven archive for LocalFit, TableVision AI, websites, experiments and future projects. Support fields as appropriate: title, slug, descriptions, category/tags, featured/order, media, external links, case-study content, honest status, verified dates and optional technology list. Follow the approved concept; avoid a uniform card grid unless justified. Reusable structured detail pages; future content should not require layout rewrites.

**Exit gate:** archive/detail system works, content is data-driven, projects accurately represented, future entries can be added, responsive/accessibility checks done, status updated.

## PHASE 7 — Websites and experiments

**Prompt:** Create a coherent showcase for website work and experiments without turning the portfolio into a cluttered catalogue. Structure entries with actual names, descriptions, screenshots, URLs and statuses; never fabricate. Make it extensible and consistent with the design direction.

**Exit gate:** websites/experiments are representable, structured and navigable; missing information handled honestly; status updated.

## PHASE 8 — About and skills

**Prompt:** Build About content around the documented journey of learning/building and interest in AI, software and products. Avoid exaggerated experience or credentials. Skills should be dynamic: add/edit/delete/reorder, optional categories/labels/icons, and no fake percentage meters. Keep content credible and visually coherent.

**Exit gate:** About and skills display/management work as appropriate; content verified; mobile/accessibility checked; status updated.

## PHASE 9 — Contact and links

**Prompt:** Implement direct contact using verified supplied destinations: WhatsApp, Instagram, project links and other approved social links. WhatsApp should be prominent but tasteful. Never invent contact details. Avoid unnecessary contact forms unless explicitly justified. Verify destinations, mobile actions and accessible labels.

**Exit gate:** links verified and functional, responsive/accessibility checks complete, status updated.

## PHASE 10 — Private CMS/admin

**Prompt:** Implement CMS after content model/architecture are ready. Admin must be private; no public registration. Use secure authentication and server-side authorization (not just client restrictions). Support project CRUD, feature/order, categories/tags, media, websites CRUD, skills CRUD/reordering, About/profile, homepage, contact/social links, preview and draft/published state if supported. Validate inputs and uploads, use least privilege, protect against common vulnerabilities, review database policies, avoid data/secret leaks. Test critical paths. No production credentials or changes without explicit approval.

**Exit gate:** authentication/authorization, CRUD, media, preview/publish, security and responsive admin checks verified; status updated.

## PHASE 11 — Integration and UX review

**Prompt:** Integrate the site and critically inspect visual consistency, navigation, spatial interactions, homepage-to-project journey, LocalFit, archive/case studies, websites/experiments, About, skills, contact, CMS, content accuracy, links, loading/empty/error states, mobile/touch, keyboard/focus, reduced motion, accessibility and performance. Identify weaknesses, prioritize and fix them; do not merely report success.

**Exit gate:** integration verified, major UX issues fixed or documented, content/links audited, status updated.

## PHASE 12 — Testing, security, accessibility and performance audit

**Prompt:** Run applicable production build, type checks, lint, unit/integration/end-to-end tests, critical CMS authorization checks, database policies, input validation, upload checks, link checks, keyboard/focus, reduced motion, responsive/mobile, accessibility, performance, SEO, console/runtime errors and secret/configuration audit. Clearly distinguish executed, manually checked, unrun and blocked checks. Do not claim tests passed unless run and inspected. Resolve critical/high issues or document blockers.

**Exit gate:** audits and tests documented, critical/high issues resolved or explicitly blocking, limitations disclosed, status updated.

## PHASE 13 — Deployment readiness and launch

**Prompt:** Prepare platform-specific deployment checklist: environment variables, secret handling, migrations, production configuration, domain/DNS, HTTPS, admin bootstrap, storage, build settings, monitoring if selected, backups/recovery, SEO, accessibility/performance, rollback and post-deploy checks. Do not deploy, change DNS, provision, spend, modify production data or use production credentials without explicit approval. If not authorized, provide a practical checklist. If authorized, deploy carefully and verify the actual live site.

**Exit gate:** configuration and checklist reviewed, authorization status explicit, actual deployment/post-deploy verification only if authorized, status updated.

## PHASE 14 — Final review and handoff

**Prompt:** Report what was built, selected design and rationale, completed pages/experiences, CMS capabilities, stack, test/audit results, limitations, bugs, deployment state, user actions, instructions for adding projects/websites/skills/media, CMS operation and continuation. Do not call it complete if critical work remains. Update status and documentation; leave repository maintainable.

**Exit gate:** handoff documented, outstanding work disclosed, repository state explained and next steps provided.

## 3. Session-start prompt

> Read `CLAUDE.md`, `docs/PORTFOLIO_BRIEF.md`, `docs/PROJECT_STATUS.md`, and `docs/PHASE_PROMPTS.md` completely before doing anything. Inspect repository and git state. Identify the current phase and next incomplete milestone from the status file. Do not restart completed work or skip ahead. Follow the phase prompt in `docs/PHASE_PROMPTS.md`. State a concise plan, then execute only that milestone. Verify the work, critically review and fix in-scope issues, and update status with decisions, files changed, checks/results, issues and next task. Do not deploy, publish, spend money or modify production without explicit approval. Stop and explain blockers instead of guessing.

## 4. Context handoff prompt

> Stop feature work. Update `docs/PROJECT_STATUS.md` with the exact current state: phase/milestone, completed work, decisions, files changed, commands/tests and results, unresolved issues, blockers and precise next task. Do not claim unverified work complete and do not start another phase. Provide a concise handoff summary.

## 5. Status-file discipline

After each milestone, record phase/milestone, status (not started/in progress/blocked/complete), work, decisions/rationale, files changed, verification/results, issues/risks, next task and a progress estimate with its basis. Estimates are estimates, not measured facts; do not inflate them.

## 6. Overall release-quality gate

Do not call the portfolio release-ready just because it looks attractive or builds. Assess: distinctive and coherent creative direction, intuitive usability, credible verified content, desktop/mobile experience, accessibility and reduced motion, performance, CMS security, maintainable structured content, working links/interactions, tests and disclosed limitations, and deployment readiness/authorization. **Challenge the weakest part before declaring any milestone complete.**


## PHASE 15 — Portfolio content and asset integration

**Prompt:** Audit every public route, CMS data structure, and asset folder; refine CMS-to-public mapping and per-project SEO metadata; document all missing copy, links, and media in an owner content checklist without fabricating content.

**Exit gate:** routes and data models audited, CMS/SEO gaps fixed, `docs/CONTENT_CHECKLIST.md` created, build/typecheck/lint/security verified, status updated.

## PHASE 16 — Git baseline and content preparation

**Prompt:** Inspect Git state, harden `.gitignore` against secrets and build artifacts, initialize Git if needed, audit staged files before creating the initial commit, prepare verified-vs-draft content notes (`docs/CONTENT_DRAFTS.md`) without inventing claims, and establish the `public/images/` asset directory structure.

**Exit gate:** Git initialized and clean initial commit created (with commit hash recorded), `.gitignore` audited, `public/images/` structure and `docs/CONTENT_DRAFTS.md` created, `docs/PROJECT_STATUS.md` updated.


## PHASE 17 — Owner content review and asset collection

**Prompt:** Review all draft content and workspace documentation; distinguish verified facts, unconfirmed drafts, and missing information; produce a concise owner-review document with exact screenshot specifications and a prioritized asset collection plan without fabricating any facts or changing the design.

**Exit gate:** `docs/OWNER_REVIEW.md` created with approve/correct/reject prompts, exact LocalFit and TableVision AI screenshot specs, prioritized asset plan, and `docs/PROJECT_STATUS.md` updated.