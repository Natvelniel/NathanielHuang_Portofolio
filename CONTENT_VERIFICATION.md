# CONTENT_VERIFICATION.md

> Source-of-truth ledger for **The Curious Builder** (`d:\Project\Porto`), maintained per PRD Section 0.4 and Section 15.2.
> Last audited: **2026-12-27**.

---

## 1. Environment & Repository Audit (Phase 1)

| Item | Observed State | Notes |
|---|---|---|
| Workspace | `d:\Project\Porto` | Greenfield — contains only `PRD.md` (no existing code, `package.json`, git repo, or assets). |
| Node.js | `v24.15.0` | Installed. |
| npm | `11.12.1` via `npm.cmd` | `npm.ps1` is blocked by Windows PowerShell Execution Policy; always invoke `npm.cmd`. |
| Git | `2.53.0.windows.1` | Installed; `git init` not yet run in `d:\Project\Porto`. |
| Python | `3.13` | Installed (not required for portfolio build). |
| Recommended Stack | Next.js (App Router, static export / SSG) + TypeScript + Tailwind CSS v4 + Lucide + GSAP/ScrollTrigger | Matches PRD Section 11.2, zero backend/DB, deployable statically to Vercel. |

---

## 2. Personal Identity & Contact

| Content | Value | Status | Source | Publication Rule |
|---|---|---|---|---|
| Brand Name | The Curious Builder | Verified | `PRD.md` | Publish |
| Full Name | Nathaniel Christian Susanto | Verified | `PRD.md`, both original certificates | Publish |
| Tagline | Curious by Nature. Building with Purpose. | Verified | `PRD.md` | Publish |
| Positioning | Software & Product Builder | Verified | `PRD.md` | Publish |
| University & Major | Information Systems, Universitas Kristen Duta Wacana (UKDW), Yogyakarta | Verified | `PRD.md` | Publish |
| Concentration | Data Analytics | Verified | `PRD.md` | Publish |
| GitHub | `https://github.com/Natvelniel` | Verified | `PRD.md` & public GitHub API | Publish |
| LinkedIn | `https://www.linkedin.com/in/nathaniel-christian-susanto/` | Verified | `PRD.md` | Publish (user-supplied profile URL) |
| Email | `nathanielchristian1109@gmail.com` | Verified | Provided directly by owner (2026-12-27) | Publish |

---

## 3. Project A — Vecta

**Repository:** `https://github.com/Natvelniel/Vecta` (default branch `main`, sole GitHub contributor `Natvelniel` — 26 commits, latest release `v0.5.2` published `2026-11-27T02:48:01Z`, MIT License).

### Code vs Documentation Discrepancies Caught

1. **Taxonomy size:** `README.md` and `docs/mobile-build-guide.md` still state *14 domains*. Actual `shared/taxonomy/` contains **23 domain JSON files** (`01_`–`23_`) + `roles_catalog.json` totaling **917 skills and 238 roles** (verified directly by parsing every JSON file on `main`, matching `v0.5.2` release notes).
2. **Native Rust vs Optional Python Scraper portals:** `README.md` lists *JobStreet, LinkedIn Guest, Kalibrr, Dealls, and Indeed RSS* under the native scraper. Actual Rust source (`apps/client/src-tauri/src/core/native_scraper/portals/`) implements **6 portals**: `dealls`, `jobstreet`, `kalibrr`, `karirhub`, `linkedin`, and `remotive`. Meanwhile, `glints_api.py`, `indeed_scraper.py`, `jobstreet_api.py`, and `linkedin_guest.py` live in the **optional Python FastAPI worker** (`services/scraper-worker/`).
3. **Bundled ATS PDF fonts:** `README.md` mentions *Inter / Roboto*. Actual `cv_export.rs` embeds `LiberationSans-Regular.ttf` and `LiberationSans-Bold.ttf`.
4. **Release binaries vs prepared platforms:**
   - **Android (`arm64-v8a`):** Released continuously (`v0.3.1` through `v0.5.2`; `v0.5.2` APK is `444.24 MB` with Neural Engine v2 offline AI pack + `SHA256SUMS.txt`).
   - **Windows x64:** Installers (`.exe`, `.msi`, portable `.zip`) were released in `v0.3.0` and `v0.3.1`; in `v0.4.0`–`v0.5.2` Windows builds are opt-in via GitHub Actions `workflow_dispatch` (`include_windows: true`).
   - **iOS:** App icons and build-guide instructions exist, **but no `.ipa` release artifact exists**. Must be framed accurately as prepared/unreleased.
   - **macOS / Linux:** Mentioned conceptually for keyring target gating (`apple-native`, `sync-secret-service`), no release artifacts published.

### Verified Technical Ecosystem

| Layer | Technologies Verified in Source |
|---|---|
| Desktop/Mobile Shell | Tauri 2 (`@tauri-apps/api ^2.2.0`, `tauri 2`, `tauri-plugin-opener`, `tauri-specta`) |
| Core Engine | Rust workspace (`vecta-taxonomy`, `vecta-neural`, `apps/client/src-tauri`), `tokio`, `reqwest` (`rustls-tls`), `scraper`, `aho-corasick` (cited in taxonomy crate/docs) |
| Local Database | SQLite WAL via `rusqlite 0.32` (bundled) with ordered SQL migrations (`001`–`009`, note `006` skipped in filename sequence) |
| Offline AI / Semantic Engine | Pure-Rust INT8 embeddings + `vecta-neural` (`neural_xlmr.rs`, `semantic_index.rs`, `reranker.rs`, `tokenizers 0.21` with `fancy-regex`) |
| Frontend | Vue 3.5, TypeScript 5.7, Pinia 2.3, Vue Router 4.5, Tailwind CSS v4, Vite 6.1, Vitest 5.1 |
| PDF Import / Export | `pdf-extract 0.7`, `typst 0.15` / `typst-as-lib 0.18` / `typst-pdf 0.15` with `shared/templates/ats_classic.typ` |
| Optional Scraper Worker | Python 3.11+, FastAPI, `httpx`, `pydantic`, `beautifulsoup4`, `python-jobspy`, `uv`, `pytest` |
| Optional Generative AI | Google Gemini API (BYOK) via `core/gemini.rs` + OS Credential Manager (`keyring 3` on desktop targets) + `core/rate_limiter.rs` |

### Feature Implementation Status

| Capability | Status | Evidence |
|---|---|---|
| Multi-domain skill taxonomy & extraction (`23 domains, 917 skills, 238 roles`) | **Implemented** | `crates/vecta-taxonomy/`, `shared/taxonomy/*.json`, `tests/benchmark.rs` |
| Offline multilingual semantic matching & reranker | **Implemented** | `crates/vecta-neural/`, `core/local_embedder.rs`, `core/neural_xlmr.rs`, `core/semantic_index.rs`, `core/reranker.rs` |
| Native Rust job scraping (6 portals) & concurrency/circuit breaker | **Implemented** | `core/native_scraper/orchestrator.rs`, `portals/{dealls,jobstreet,kalibrr,karirhub,linkedin,remotive}.rs` |
| Cross-portal deduplication & recruitment scam / red-flag detection | **Implemented** | `core/native_scraper/quality.rs`, `core/opportunity.rs`, README & release notes |
| Optional Python/FastAPI scraper fallback worker (Glints, Indeed, JobStreet, LinkedIn) | **Implemented (optional)** | `services/scraper-worker/app/` + `tests/` |
| PDF CV import, Master CV management, multi-profile switcher & live A4 preview | **Implemented** | `core/cv_import.rs`, `CvStudioView.vue`, `CvA4Preview.vue`, `ProfileSwitcher.vue` |
| ATS-oriented PDF export (Typst) | **Implemented** | `core/cv_export.rs`, `shared/templates/ats_classic.typ` |
| Application pipeline tracker & interview prep (STAR) | **Implemented** | `ApplicationPipelineBoard.vue`, `core/interview_prep.rs`, `InterviewPrepCard.vue` |
| Local 0-token learning roadmap | **Implemented** | `core/roadmap_local.rs`, `RoadmapView.vue` |
| Optional BYOK Gemini AI workflows (batch extraction, cover note copilot, gap analysis, roadmap) | **Implemented (optional BYOK)** | `core/gemini.rs`, `shared/schemas/*.schema.json`, `ApplyCopilotCard.vue`, `GapAnalysisCard.vue` |
| Windows desktop release on latest tag (`v0.5.2`) | **Partially shipped / manual workflow** | Released binaries in `v0.3.0`–`v0.3.1`; `v0.5.2` workflow requires manual `workflow_dispatch` for Windows |
| iOS build | **Planned / prepared (no binary released)** | Icons and guide exist; no `.ipa` in GitHub Releases |
| Real-world user metrics / precision benchmark run output | **Unverified locally** | README states benchmark gates (`Precision >= 0.95`, `Recall >= 0.92`, `< 100 ms` for 1,000 jobs) — cite only as *repository test-gate targets* unless benchmark output is run/verified directly; omit user/adoption counts. |

### Assets Gap

- **No UI screenshots exist in `Natvelniel/Vecta`** (only `favicon.png` and `src-tauri/icons/`).
- **Required from owner:** 3–5 real desktop and/or Android screenshots of Vecta (e.g., Onboarding/Dashboard, Jobs Feed/Match Score, CV Studio/ATS Preview, Competency Map/Roadmap).

---

## 4. Project B — Patawi BrewSpace

**Correct Repository Identified:** `https://github.com/Natvelniel/PatawiBrewspace` (26 commits, sole GitHub contributor `Natvelniel`, pushed `2026-12-25`, homepage `https://patawi-brewspace-app.vercel.app`).
*(Note: Older repo `Natvelniel/Patawi-BrewSpace` — Vite + React 19, updated `2026-11-09` — points to `https://patawi-brewspace.vercel.app`, NOT the PRD URL.)*

### Verified Tech Stack (`package.json`, `next.config.ts`, `HANDOVER.md`, `vercel.json`)

| Layer | Technologies Verified |
|---|---|
| Framework & UI | Next.js `16.5.1` (App Router, `output: 'standalone'`), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `v4`, `@phosphor-icons/react` |
| Database, Auth & Storage | PostgreSQL / Supabase (`@supabase/supabase-js`, `@supabase/ssr`, `postgres`), RLS migrations `001`–`010` (`supabase/bootstrap_all.sql`), Storage bucket `product-images` |
| Payments & Validation | Midtrans Core API QRIS adapter (`simulator` for staging/demo, `midtrans` with SHA-512 webhook for production), `qrcode`, `zod` |
| Notifications & Security | WhatsApp adapter (Fonnte / Wablas), Resend email invoices, Upstash Redis rate limiter, Cloudflare Turnstile, strict CSP & security headers |
| Testing | Vitest `4.1.12` (unit + integration), Playwright `1.65.2` (E2E) |
| Deployment | Vercel (`sin1` region, daily cron stub; `pg_cron` / QStash / VPS Docker + Caddy options documented in `docs/HANDOVER.md`) |

### Verified Features (Source Code + Live App Inspection on `2026-12-27`)

| Feature | Status | Notes |
|---|---|---|
| Product catalog (14 SKUs across 3 categories) | **Implemented & Verified Live** | Premium Espresso Blend (6), Komersial Espresso Blend (6), Robusta (2), served from `GET /api/catalog`. Variants `200g`/`500g`/`1kg` & grind options. |
| Product search | **Implemented & Verified Live** | Instant search across bean names, origins, and tasting notes with empty state & reset. |
| Product filtering & sorting | **Implemented & Verified Live** | Category tabs, roast pills, `Filter & Urutkan` modal (Process, per-kg price brackets, sort). |
| Grind guide modal | **Implemented & Verified Live** | 4 grind profiles (`Whole Bean`, `Coarse`, `Medium`, `Fine`) with brew recommendations. |
| Shopping cart | **Implemented & Verified Live** | Variant+grind combinations, quantity stepper, inline notes editing, voucher input (`Pakai`). |
| Checkout & dynamic shipping quote | **Implemented (order submission not executed in audit)** | Guest & member checkout, `POST /api/shipping/quote` verified live (Purwokerto Utara = `Rp 15.000`, Jakarta rejected with local-only alert), Self Pick-up (`Rp 0`), Midtrans/QRIS adapter (`simulator` vs `midtrans`). |
| Order tracking (6-stage + token lookup + pickup PIN) | **Implemented UI & API (live order untested)** | `/api/orders/lookup`, `TrackingView.tsx`, 10-second refresh UI; live test order intentionally not placed. |
| Customer profile & address book | **Implemented behind Auth (`GET /api/me` 401 logged out)** | Up to 5 saved addresses, brew preferences, auth modal (`Masuk` / `Daftar Baru`). |
| Favorites / Wishlist | **Implemented & Verified Live** | Works client-side logged-out; synced to `/api/favorites` when authenticated. |
| B2B Membership | **Implemented behind account/admin approval** | Mentioned in UI/profile; `POST /api/me/member-request` and `/admin/members` approval workflow exist in code. No self-serve signup selector on registration modal. |
| Admin console (`/admin`) | **Implemented in source (auth-gated, not entered in live audit)** | Overview metrics, order transitions, catalog & Supabase Storage uploads, atomic stock ledger, vouchers, B2B members, beta logs, store settings. |
| Automated tests | **Present in repo** | Unit, integration (checkout, auth-member, admin-api, schema-rls, webhook-cron), and Playwright E2E spec. |

### Observed Minor Live App Notes (Helpful for Honest Case Study "Challenges & Decisions" or Caveats)

- Single-route storefront SPA on `/`; direct subpaths like `/katalog` return `404` (legacy routes `/menu`, `/cart`, `/checkout`, `/account` are redirect routes in source code).
- Live homepage copy references "seluruh Indonesia", while checkout enforces local Purwokerto In-House Courier or Self Pick-up.
- Category packaging photos are shared per line (`patawi-fijne-dag.jpg`, `patawi-mazzel-dragger.jpg`, `patawi-robusta.jpg`).
- **No business metrics** (orders, revenue, customers, conversion) exist or may be claimed.
- **Role/ownership note:** GitHub shows `Natvelniel` as sole contributor (26 commits), and `HANDOFF.md` / `HANDOVER.md` frame it as a client handoff for Patawi Coffee Roastery — confirm with owner whether to describe it as a solo freelance/client project, academic project, or independent build.

### Verified Real Assets Available

- `public/assets/patawi-fijne-dag.jpg`, `patawi-mazzel-dragger.jpg`, `patawi-robusta.jpg`, logos (`patawi-logo-dark.png`, `patawi-logo-gold.png`, `patawi-logo-light.png`) in `Natvelniel/PatawiBrewspace`.
- Live desktop screenshot captured during audit (`final_step_30.png`). Additional clean high-resolution screenshots of Home, Catalog, Product Detail, Cart/Checkout, and (if desired) Admin Console should be captured or confirmed for publication.

---

## 5. Candidate Skills Verification (Expertise Section)

| Skill | Classification | Evidence |
|---|---|---|
| TypeScript | **Used in Projects** | Vecta (`apps/client`), Patawi BrewSpace (Next.js) |
| JavaScript | **Used in Projects** | Vecta, Patawi BrewSpace, `EVChargeHub-App` (`auth.js`), `Vonny` |
| Vue 3 | **Used in Projects** | Vecta (`apps/client`, Vue 3.5 + Pinia + Vue Router) |
| React / Next.js | **Used in Projects** | Patawi BrewSpace (Next.js 16 + React 19) |
| Tailwind CSS | **Used in Projects** | Vecta (v4), Patawi BrewSpace (v4) |
| Rust | **Used in Projects** | Vecta (`vecta-taxonomy`, `vecta-neural`, `src-tauri`) |
| Tauri 2 | **Used in Projects** | Vecta desktop & Android packaging |
| SQLite | **Used in Projects** | Vecta (`rusqlite` WAL), `ProgMob_UTS` (EF Core SQLite) |
| PostgreSQL / Supabase | **Used in Projects** | Patawi BrewSpace (RLS, Pooler, Storage) |
| Python | **Used in Projects** | Vecta optional scraper worker (`services/scraper-worker`), `Capstone` ML scripts, `toko-online` |
| FastAPI | **Used in Projects** | Vecta optional scraper worker (`services/scraper-worker`) |
| Gemini API (BYOK / AI Integration) | **Used in Projects** | Vecta (`core/gemini.rs`), Gemini Academy 24 JP certification |
| C# | **Used in Projects** / **Certified** | `ProgMob_UTS` (ASP.NET Core Web API + .NET MAUI Blazor Hybrid), Foundational C# with Microsoft cert |
| PHP | **Familiar** | `EVChargeHub-App` (`Regis.php`, minimal repo docs) — Laravel not yet verified in public repos |
| Git & GitHub | **Used in Projects** | Multiple repos, GitHub Actions CI/release workflow in Vecta |
| Laravel | **Unverified — confirm before publishing** | Listed in PRD candidate list, not visible in inspected public GitHub repos |
| MySQL | **Unverified — confirm before publishing** | Listed in PRD candidate list, not visible in inspected public GitHub repos |
| Oracle RDBMS | **Unverified — confirm before publishing** | Listed in PRD candidate list, not visible in inspected public GitHub repos |
| Visual Studio / VS Code / Figma | **Familiar (tools — confirm)** | Listed in PRD candidate list; Figma not verifiable via GitHub |
| Agentic AI / Multi-Agent Systems | **Currently Exploring** | PRD Section 7.6 (personal intellectual interest, not claimed as production qualification) |
| Data Analytics | **Academic Concentration / Exploring** | UKDW Information Systems concentration (`PRD.md`), `Capstone` ML scripts |

---

## 6. Certifications (Verified from Original PDFs, 2026-12-27)

| Certification | Issuer(s) | Date | ID / Link | Additional Verified Details | Status |
|---|---|---|---|---|---|
| **Foundational C# with Microsoft** (Developer Certification) | freeCodeCamp & Microsoft | October 8, 2025 | `https://freecodecamp.org/certification/nathanielchristiansusanto/foundational-c-sharp-with-microsoft` (HTTP `200` verified) | Signed by Quincy Larson (Executive Director, freeCodeCamp.org) & Julia Liuson (President, Microsoft Developer Division) | **Verified — Publish** |
| **Gemini Academy for Higher Education Training and Certification** (Certificate of Completion) | Google for Education & Paideia Educational Solutions | September 11, 2026 (Jakarta) | Certificate ID: `GGLM26090251` | Total **24 JP** (12 synchronous modules × 2 JP each covering Gemini & NotebookLM); signed by Olivia Husli Basrin & Yoshua B.A Sirait, B.Sc., M.Pd. *(QR code present; encoded URL not yet decoded)* | **Verified — Publish** |

---

## 7. Experience & Leadership (Requires Owner Confirmation)

| Organization / Event | Role Listed in PRD | Key Facts Listed in PRD | Status |
|---|---|---|---|
| OKAP 2026 | Chairperson, HMSI | Led 11-member committee; orientation for >40 new students | **Requires owner confirmation of dates & exact figures** |
| MASASI 2026 | Program Lead | Recruitment & interviews; 6 applicants, all accepted | **Requires owner confirmation of dates & exact figures** |
| ISCD 2026 | Steering Committee | Monitoring, assessment, feedback, oversight (non-operational) | **Requires owner confirmation of dates** |
| Sysfest 2026 | Steering Committee | Monitoring, evaluation, feedback, oversight (non-operational) | **Requires owner confirmation of dates** |
| ISCD 2025 | Master of Ceremony & Event Division | Event concept, rundown, cue cards, MC, coordination | **Requires owner confirmation of dates** |
| HMSI | Anggota Sosial Mahasiswa | Role title only until responsibilities are documented | **Show role title only (pending confirmation)** |

---

## 8. Items Omitted & Open Questions for Owner

### Omitted (No Evidence)
- User counts, revenue, conversion rates, or business impact metrics for Vecta or Patawi BrewSpace.
- Testimonials, awards, press, publications, or academic research achievements.
- Fake location availability, online status, live clock, or visitor counter.
- Unverified candidate skills (`Laravel`, `MySQL`, `Oracle RDBMS`) until confirmed by owner.
- iOS release claim for Vecta (no `.ipa` published).
- QR verification URL for Gemini Academy certificate until decoded/provided.

### Needed from Owner
1. **Real screenshots of Vecta** (desktop and/or Android) — none exist in the GitHub repo.
2. **Confirmation of Experience details** (exact months/years and figures for OKAP 2026, MASASI 2026, ISCD 2026, Sysfest 2026, ISCD 2025, HMSI).
3. **Confirmation of Patawi BrewSpace framing** (client/freelance commission vs independent/academic project) and whether we may capture/use clean product & app screenshots from `patawi-brewspace-app.vercel.app` (and optionally `/admin` if you want to share screenshots).
4. **Confirmation of unverified skills** (`Laravel`, `MySQL`, `Oracle RDBMS`, `Figma`, `VS Code`, `Visual Studio`) and accurate category (`Used in Projects` vs `Familiar` vs `Currently Exploring`).
5. **Optional:** Real portrait/editorial photo of Nathaniel if you want a personal photograph in Hero or About (otherwise typography/editorial project visuals lead).
6. **Optional:** Decoded URL from the Gemini Academy QR code (if you want the certificate link clickable).
7. **Deployment target & domain:** Confirm if deploying on Vercel and whether a custom domain exists (omit canonical domain until known).
