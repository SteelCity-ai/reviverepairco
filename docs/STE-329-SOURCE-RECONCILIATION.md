# STE-329 — Live production vs GitHub `main`: source reconciliation plan

- **Issue:** STE-329 (Revive website B2)
- **Date:** 2026-12-07 (America/New_York)
- **Author:** Luke (build)
- **Repo:** `SteelCity-ai/reviverepairco`, branch `codex/STE-329` from `main` `6e1be55`
- **Scope of this run:** compare live production routes with GitHub, produce this plan. No deploy, no live-file replacement, no credential change, no merge to `main`.
- **Current disposition (Dec 8, KITT/Mike):** compare actual production routes with GitHub and produce a source reconciliation plan. Do not deploy, replace live files, or push a stale branch.

## 1. Result in one paragraph

Live production is still ahead of GitHub `main`. The live `/blog` index and `/api/og` are HTTP 200; a build from `main` returns 404 for both. The live `/blog` is a **static five-card page** with its own copy and layout; open PR #3 adds a **different, portal-API-driven** blog, so PR #3 is not the live source. `main` also carries a non-portable `turbopack.root: "/home/runner/workspace"` that makes `next build` fail outside Replit; PR #3 contains the one-line fix, and this branch includes that fix because it is required for any local build and is the cause of B1's Vercel failure. The remaining capture (the exact live `/blog` page and `/api/og` route) still needs either Replit workspace read access or Mike's confirmation that the live build is intentionally separate. Recommendation: take the small static-page reconstruction path now for deploy safety, keep PR #3 as a separate product decision, and ask Mike for Replit access if exact fidelity is required.

## 2. Live route inventory (probed 2026-12-07)

`curl` against `https://reviveroofrepair.com`:

| Route | Live result |
|---|---|
| `/` | 200 `text/html` |
| `/blog` | 200 `text/html` (static five-card index) |
| `/blog/how-to-spot-hail-damage-roof-pennsylvania` | 200 `text/html` |
| `/api/og` | 200 `image/png` (1200×630; `?brand=roofing` 48,212 bytes, `?brand=repair-co` 42,370 bytes) |
| `/api/contact` | 405 on GET (POST endpoint; expected) |
| `/about` | 200 `text/html` |
| `/services` | 200 `text/html` |
| `/roofing` | 308 → `https://reviveroofrepair.com/` |
| `/general-contracting` | 308 → `https://reviverepairco.com/general-contracting` |
| `/renovation` | 301 → `https://reviverepairco.com/general-contracting/renovations` |
| `/demolition` | 301 → `https://reviverepairco.com/general-contracting/demolition` |
| `/gallery` | 200 `text/html` |
| `/contact` | 200 `text/html` |
| `/sitemap.xml` | 200 `application/xml` |
| `/robots.txt` | 200 `text/plain` |
| `/login` | 307 → `https://revive-roof-repair.replit.app/portal/sign-in` |

The live `/blog` page is dynamic (`cache-control: private, no-cache, no-store, max-age=0, must-revalidate`) because it reads the brand from request headers. Its HTML title is `Revive Repair Specialists Blog — Central PA Roofing & Home Guides`; the canonical URL is `https://reviveroofrepair.com/blog`; `twitter:image` is `https://reviveroofrepair.com/api/og?brand=roofing`.

Live `/blog` cards (exact copy and metadata observed):

| # | Slug | Category | Date | Read time | Title |
|---|---|---|---|---|---|
| 1 | `how-to-spot-hail-damage-roof-pennsylvania` | Roofing Guide | April 15, 2025 | 7 min | How to Spot Hail Damage on Your Roof |
| 2 | `does-insurance-cover-roof-replacement-pennsylvania` | Insurance Guide | April 20, 2025 | 9 min | Does Homeowners Insurance Cover Roof Replacement in Pennsylvania? |
| 3 | `asphalt-shingle-vs-metal-roof-cost-pennsylvania` | Buying Guide | May 1, 2025 | 8 min | Asphalt Shingle vs Metal Roof: Central PA Cost Comparison |
| 4 | `what-to-do-after-storm-pennsylvania` | Storm Guide | May 10, 2025 | 6 min | What to Do After a Storm — PA Homeowner's Checklist |
| 5 | `best-roof-shingles-pennsylvania` | Product Guide | May 20, 2025 | 7 min | Best Roof Shingles for Pennsylvania Weather: GAF vs CertainTeed vs Owens Corning |

## 3. Repo route inventory (`main` `6e1be55`)

`artifacts/web/app` contains:

- `/` (200 in the local build)
- `/blog/<slug>` for the same five static posts (200)
- **No `/blog` index** (404)
- **No `/api/og`** (404)
- `/api/contact` (POST)
- `/about`, `/services`, `/roofing`, `/general-contracting`, `/renovation`, `/demolition`, `/gallery`, `/contact`
- `/sitemap.xml` (`app/sitemap.ts`), `/robots.txt` (`app/robots.ts`)
- `/login` (a rendered login page, not a 307 redirect)

The repo also contains a second, divergent copy at the repository root: `app/`, `middleware.ts`, `next.config.ts`, `lib/`. It is not the deployment target (`artifacts/web` is, per `replit.md`). Root `app/` and `artifacts/web/app/` differ in at least 20 files; `blog/layout.tsx` and `login/page.tsx` are identical. This is the B3 risk in `ARCHITECTURE-AND-PURPOSE.md`.

## 4. Live-vs-repo diff list

| # | Difference | Live | Repo `main` | Owner / next action |
|---|---|---|---|---|
| 1 | `/blog` index | 200, static five-card page with custom copy, `max-w-5xl`, two-column grid, category badges, dates/read times | 404; only `layout.tsx` plus five static post directories | Luke: capture or reconstruct (decision below) |
| 2 | `/api/og` | 200 `image/png`, 1200×630, brand-dependent; used by live `/blog` `twitter:image` | 404; no source at any commit | Luke: capture from Replit or reconstruct with `next/og` |
| 3 | `/login` | 307 → `https://revive-roof-repair.replit.app/portal/sign-in` | 200 rendered login page (`app/login/page.tsx`) | B4 owner: point at canonical portal URL; do not change in B2 |
| 4 | `/roofing` | 308 → `/` | 200 rendered roofing page | Separate decision (live behavior not in repo) |
| 5 | `/general-contracting` | 308 → `https://reviverepairco.com/general-contracting` | 200 rendered GC page on both domains | Separate decision |
| 6 | `/renovation` | 301 → `https://reviverepairco.com/general-contracting/renovations` | 200 rendered renovation page | Separate decision |
| 7 | `/demolition` | 301 → `https://reviverepairco.com/general-contracting/demolition` | 200 rendered demolition page | Separate decision |
| 8 | Turbopack root | n/a (live build) | `artifacts/web/next.config.ts` hard-codes `turbopack.root: "/home/runner/workspace"`; `next build` fails with `Invalid distDirRoot: ".next"` | Luke: path-safe fix (included in this branch) |
| 9 | Duplicate site tree | n/a | Root `app/` and `artifacts/web/app/` diverge | B3 owner: retire the duplicate |

## 5. PR #3 assessment (`rap/4.1-blog-consumption`, head `eee68f0`)

- Open since 2026-08-30; base `main`; `mergeable: true`, `mergeable_state: clean`; the Vercel Preview Comments check is `success`; the commit status API currently reports `pending` with no statuses. Treat the green state as unverified until the Vercel deployment is re-run.
- Files: `artifacts/web/app/blog/page.tsx`, `artifacts/web/app/blog/[slug]/page.tsx`, `artifacts/web/lib/blog-api.ts`, `artifacts/web/app/sitemap.ts`, `artifacts/web/next.config.ts`, `artifacts/web/package.json`, `pnpm-lock.yaml`.
- **It is not the live `/blog` source.** The PR page uses `max-w-6xl`, `md:grid-cols-2 lg:grid-cols-3`, `rounded-lg`, `post.heroImageUrl`, and `getPublishedPosts()` from `lib/blog-api.ts`. The live page uses `max-w-5xl`, `sm:grid-cols-2 lg:grid-cols-2`, `rounded-2xl`, static images, and static copy. The titles also differ (`Central PA Roofing & Renovation Guides` in the PR vs `Central PA Roofing & Home Guides` live).
- `lib/blog-api.ts` defaults `PORTAL_API_BASE` to `https://portal-dev.reviverepairco.com/api/v1` and calls `/blog/public`. The live static page does not call the portal API. Merging PR #3 would change `/blog` from static to portal-driven, and would depend on the portal API being reachable and populated in production.
- PR #3 does **not** add `/api/og`.
- PR #3 does contain the `turbopack.root` portability fix (`path.join(__dirname, "../..")`). That fix is the prerequisite for a working build outside Replit and for B1's Vercel check.

## 6. Build and route verification (this branch)

This branch (`codex/STE-329`) contains only the path-safe Turbopack fix plus this document. Verification performed:

- `pnpm --filter @workspace/web run typecheck` → exit 0.
- `pnpm --filter @workspace/web run build` on unmodified `main` → **fails**: `Invalid distDirRoot: ".next"` caused by `turbopack.root: "/home/runner/workspace"`.
- `pnpm --filter @workspace/web run build` with the path-safe fix → **passes**: 27 routes generated.
- `next start` + `curl` on the built output:

| Route | Local result | Required by B2 |
|---|---|---|
| `/` | 200 | yes |
| `/blog` | **404** | yes |
| `/blog/how-to-spot-hail-damage-roof-pennsylvania` | 200 | yes |
| `/api/og` | **404** | yes |
| `/about` | 200 | yes |
| `/general-contracting` | 200 | yes |
| `/sitemap.xml` | 200 | yes |
| `/login` | 200 (page) | no (B4) |

So the current branch + Turbopack fix renders 5 of the 7 required routes. The two gaps are exactly the two live sources that are missing from the repo: `/blog` and `/api/og`.

## 7. Decision needed

**Decision owner:** Mike. **Recommendation prepared for:** Codex / decisions desk.

- **Option A — Capture from Replit (highest fidelity).** Grant read access to the Replit workspace that serves `reviveroofrepair.com`; copy the exact `artifacts/web/app/blog/page.tsx` and `artifacts/web/app/api/og/*` source into the repo; document the exact source revision. This is the only path that captures the true original. It needs Mike to provide access or confirm the workspace location.
- **Option B — Reconstruct from live output (fastest deploy-safety path).** Rebuild the static five-card `/blog` page to match the live copy/layout/metadata, and add a `next/og` route that produces a 1200×630 brand card. Document both as reconstructions, not originals. This is small (one page + one route), matches the live behavior, and does not depend on the portal API. It does not recover the original source.
- **Option C — Adopt PR #3's portal-driven blog.** Rebase PR #3, point `PORTAL_API_URL` at production, verify the portal API has the five published posts, and accept the behavior change from static to portal-driven. Still add `/api/og` separately. This is a product decision, not a capture.

**Recommendation:** Option B now for the P0 deploy-safety gap, with Option A as the fidelity follow-up if Mike wants the exact source. Keep PR #3 separate: it is a useful future feature, but merging it as a "capture" would replace the live static page with a different, portal-dependent implementation. If Mike confirms the live build is intentionally separate and should not be reconciled, then no capture is needed; record that decision and close the B2 gap as "intentional separation."

## 8. Proposed next actions and owners

1. **Mike:** choose A, B, or C; for A, provide Replit workspace read access; for C, confirm the production portal API is the intended blog backend.
2. **Luke:** on B, add `artifacts/web/app/blog/page.tsx` (static five cards, live copy, brand-aware metadata) and `artifacts/web/app/api/og/route.tsx` (`next/og`, 1200×630, `brand` query); run typecheck/lint/build and verify the seven routes. On A, copy the exact source and record the Replit revision.
3. **Han:** independent QA on the chosen path (desktop/mobile `/blog`, one post, `/api/og` content type and dimensions, `/sitemap.xml`).
4. **B4 owner:** fix `/login` to the canonical portal URL; do not fold into B2.
5. **B3 owner:** retire the duplicate root `app/` tree; do not fold into B2.
6. **Codex/decisions desk:** record the A/B/C decision and re-surface it to Mike.

## 9. Boundaries observed in this run

- No deploy and no Replit Deployments action.
- No live-file replacement.
- No merge to `main`.
- No credential or Replit configuration change.
- No push of the stale `rap/4.1-blog-consumption` branch; this is a fresh `codex/STE-329` branch from `main` `6e1be55`.

## In plain English

The live website has a blog list page and a social-sharing image maker that the GitHub code does not have. If we build the website from GitHub today, those two things disappear. I compared the live site with the code, checked an old pull request that adds a blog, and found that the old pull request is a different blog that depends on the portal system, so it is not the same page that is live now. I also found a small build setting that breaks the build on any computer except Replit; this branch includes the one-line fix, and the build now works. The build still shows the two missing pieces, `/blog` and `/api/og`. Mike needs to choose one of three paths: get me into the Replit workspace so I can copy the real source, let me rebuild the two pieces from the live page and mark them as rebuilt, or approve the old pull request's portal-based blog as the new direction. Nothing was deployed, merged, or changed on the live site.
