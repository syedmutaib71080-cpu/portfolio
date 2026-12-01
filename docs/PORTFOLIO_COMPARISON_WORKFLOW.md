# Portfolio AI Tool Comparison Workflow — Antigravity vs Google AI Studio

## Objective
Build two independent implementations of Syed Mutaib's personal portfolio using the same project brief, requirements, creative direction, phase prompts and evaluation criteria.

- Track A: Antigravity
- Track B: Google AI Studio

Compare their concepts, implementation quality, creativity, functionality, maintainability, performance, responsiveness, accessibility, security and completion. Neither tool is automatically the winner.

## 1. Isolation rule
**Do not have both tools edit the same working directory or branch at the same time.**

Create two copies:

```text
Portfolio-Comparison/
├── Portfolio-Antigravity/
│   ├── CLAUDE.md
│   └── docs/
│       ├── PORTFOLIO_BRIEF.md
│       ├── PROJECT_STATUS.md
│       └── PHASE_PROMPTS.md
└── Portfolio-GoogleAIStudio/
    ├── CLAUDE.md
    └── docs/
        ├── PORTFOLIO_BRIEF.md
        ├── PROJECT_STATUS.md
        └── PHASE_PROMPTS.md
```

Use the same initial state and same documents in both copies. Preserve a backup before cleanup or copying. If Git is used, use separate repositories, branches or worktrees to avoid overlapping edits.

## 2. Source of truth
Both implementations must follow the same documents:
1. `CLAUDE.md`
2. `docs/PORTFOLIO_BRIEF.md`
3. `docs/PROJECT_STATUS.md`
4. `docs/PHASE_PROMPTS.md`

Do not invent requirements, facts about the user, achievements, project features, testimonials, metrics or URLs.

Both tools may propose their own stack and architecture in Phase 2, but decisions must be explained and compared. Neither may silently alter the shared requirements.

## 3. Independent creative exploration
Each tool must independently complete Phase 0 and Phase 1. Each must develop at least three genuinely different creative concepts following the Creative Direction Override in `docs/PHASE_PROMPTS.md`.

Do not share the other tool's concept, code, screenshots or implementation with either tool before both have completed their initial concept selection. This helps reduce cross-contamination.

Compare concepts using:
- Originality and memorability.
- Coherence of design language.
- Navigation clarity.
- LocalFit featured presentation.
- Project discovery.
- Mobile adaptation.
- Accessibility.
- Performance risks.
- Complexity and maintainability.
- Personal credibility.

Document each tool's concept, strengths, weaknesses and selection rationale.

## 4. Milestone parity
Both tracks should attempt the same milestone before comparison. Do not let one tool jump ahead significantly while the other is still working on an earlier milestone.

Milestones:
0. Repository audit and discovery.
1. Creative concepts and selection.
2. Architecture, technology and experience blueprint.
3. Design system and prototype.
4. Homepage and immersive hero.
5. LocalFit featured showcase and case study.
6. Project archive and case-study system.
7. Websites and experiments.
8. About and skills.
9. Contact and social links.
10. Secure CMS/admin.
11. Integration and UX refinement.
12. Testing, security, accessibility and performance.
13. Deployment readiness and launch.
14. Final review and handoff.

Do not deploy either implementation without explicit approval.

## 5. Session workflow for each tool
At the start of each session:
1. Read `CLAUDE.md`, `docs/PROJECT_STATUS.md` and relevant portions of `docs/PORTFOLIO_BRIEF.md` and `docs/PHASE_PROMPTS.md`.
2. Inspect that track's own workspace and state.
3. Identify the current phase and exact milestone.
4. Plan briefly.
5. Work only on that milestone.
6. Test and critically review the work.
7. Update `docs/PROJECT_STATUS.md`.
8. Stop and provide a concise handoff.

Do not dump whole files, huge logs, dependency trees or redundant tool output. Keep sessions focused and context efficient. Context limits should be handled by concise documentation and milestone handoffs—not by omitting requirements or quality checks.

## 6. Shared phase-start prompt
Use this prompt for either tool, changing only the track name:

> You are working on the **[Antigravity / Google AI Studio]** comparison track of my personal portfolio project. Read `CLAUDE.md`, `docs/PROJECT_STATUS.md`, and the relevant sections of `docs/PORTFOLIO_BRIEF.md` and `docs/PHASE_PROMPTS.md`. Inspect this workspace and recover the exact current state. Follow the phase instructions and the Creative Direction Override. Do not restart completed work or jump ahead. Work only on the current milestone. Plan briefly, implement, verify, critically review and fix issues within scope. Update `docs/PROJECT_STATUS.md` with decisions, files changed, tests/results, blockers and next task. Do not deploy or make consequential production changes without explicit authorization. Report the milestone result concisely.

## 7. Shared handoff prompt
Use when ending a session or approaching context limits:

> Stop feature work. Update this track's `docs/PROJECT_STATUS.md` with the exact state: current phase/milestone, completed work, decisions, files changed, checks and results, unresolved issues, blockers and precise next task. Do not start another milestone. Provide a concise handoff. Do not claim unverified work as complete.

## 8. Comparison reports
After each major milestone, record a comparison using this template:

### Milestone
- Phase and milestone name:
- Antigravity status:
- Google AI Studio status:

### Deliverables
- Antigravity:
- Google AI Studio:

### Evidence
- Builds/tests actually run:
- Visual review:
- Mobile review:
- Accessibility review:
- Performance observations:
- Security review, where relevant:

### Scorecard (1–10)
Score only with concrete evidence. If an item has not been evaluated, mark it **Not assessed**, not zero.

| Criterion | Antigravity | Google AI Studio | Evidence / notes |
|---|---:|---:|---|
| Originality | | | |
| Visual coherence | | | |
| Usability | | | |
| LocalFit presentation | | | |
| Functional correctness | | | |
| Code quality | | | |
| Maintainability | | | |
| Responsive design | | | |
| Accessibility | | | |
| Performance | | | |
| Security (when relevant) | | | |
| Milestone completeness | | | |

### Critical review
- Weakest aspect of Antigravity's result:
- Weakest aspect of Google AI Studio's result:
- Best ideas worth retaining:
- Risks or unverified claims:
- Decision: keep Track A, keep Track B, combine selected ideas, or continue independently.

Do not combine code automatically. Before borrowing ideas or code, assess architecture compatibility, licenses/attribution requirements for external assets, functionality, security and test impact. Keep a backup and document the merge.

## 9. Fairness rules
- Same brief and phase instructions.
- Same milestone goals.
- Similar time/effort budgets where feasible; record major differences.
- No sharing the competitor's code or screenshots before initial concept selection.
- No fabricated metrics, test results or capabilities.
- Scores are evidence-based and can be **Not assessed**.
- Prefer verified working behavior over polished claims.
- The evaluation is a comparison, not a competition to maximize complexity.
- Creative ambition must not override usability, accessibility, performance, security or maintainability.

## 10. Final selection
At the end, conduct a full comparison and select:
- The strongest overall implementation, or
- A carefully tested combination of compatible components/design ideas.

Before final selection, compare the working sites, code, build/test evidence, mobile behavior, performance, accessibility, security and actual functionality.

Do not merge or deploy until the user explicitly approves the chosen direction.
