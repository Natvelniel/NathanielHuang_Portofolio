# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Open (greenfield at `d:\Project\Porto`). Recommended default per `PRD.md` Section 11.2: Next.js (App Router, static export / SSG) + TypeScript + Tailwind CSS v4 + Lucide + GSAP/ScrollTrigger, deployable to Vercel with no backend or database. Pending owner confirmation (plus deploy target / custom domain).

## Users

- **Primary:** Recruiters and hiring managers evaluating Nathaniel for internships or entry-level roles (need identity, focus, verified capabilities, real projects, and contact within ~30 seconds).
- **Primary:** Developers and technical professionals inspecting architecture, stacks, implementation decisions, and source repositories.
- **Primary:** Potential collaborators interested in shared ideas, experiments, and product building.
- **Secondary:** University peers, academic connections, and technology enthusiasts.

## Product Purpose

**The Curious Builder** is Nathaniel Christian Susanto's personal portfolio website. It presents a distinctive personal brand balancing software development, analytical thinking, product-oriented problem solving, and intellectual curiosity — turning curiosity into tangible work (`CURIOUS -> EXPLORE -> UNDERSTAND -> BUILD -> GROW`).

Success means a visitor understands who Nathaniel is, what he focuses on, what he has built, his honest technical capabilities, and how to contact him within roughly 30 seconds, and feels encouraged to inspect the Vecta and Patawi BrewSpace case studies.

## Positioning

"Curious by Nature. Building with Purpose." — Positioned as a **Software & Product Builder** and Information Systems student (Data Analytics concentration) at Universitas Kristen Duta Wacana (UKDW), Yogyakarta. Rather than listing technologies as a generic developer template, the portfolio proves curiosity turned into shipped software (a local-first Rust/Tauri/Vue career OS and a production-ready Next.js/Supabase coffee roastery ordering platform) while keeping personal intellectual interests honestly separate from formal qualifications.

## Operating Context

- Routes required: `/` (homepage), `/projects/vecta` (Vecta case study), `/projects/patawi-brewspace` (Patawi BrewSpace case study). Optional: custom 404; resume only if a verified file is supplied.
- Homepage order: Hero, About / Exploration, Selected Works (only Vecta and Patawi BrewSpace), Expertise (3 honest tiers: `Used in Projects`, `Familiar`, `Currently Exploring` — no percentages/bars), Experience & Leadership (OKAP 2026, MASASI 2026, ISCD 2026, Sysfest 2026, ISCD 2025, HMSI), Beyond Code / Intellectual Exploration (AI & Intelligent Systems, Human & Society, Philosophy), Certifications (Foundational C# with Microsoft, Gemini Academy for Higher Education), Contact, Footer.
- Out of scope: blog, newsletter, CMS, admin dashboard, auth, database, embedded chatbot/AI assistant, live clock, online status, visitor counter, testimonials, mini-games.

## Capabilities and Constraints

- Static website architecture (no backend, DB, auth, or CMS).
- Priority order: 1. Factual accuracy, 2. Functional correctness, 3. UX & accessibility, 4. Visual consistency, 5. Performance, 6. Motion & decorative effects.
- Hard content rules: never fabricate metrics, awards, user counts, testimonials, tech stacks, functionality, or screenshots; distinguish implemented vs partial/planned features; never exaggerate oversight roles into operational leadership.
- Native vertical scrolling mandatory (no global scroll hijacking); full `prefers-reduced-motion` support.
- Core Web Vitals targets: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.
- Open owner confirmations tracked in `CONTENT_VERIFICATION.md`: experience dates/figures, Patawi framing (client/freelance vs independent), unverified skills (`Laravel`, `MySQL`, `Oracle RDBMS`, tools), Vecta UI screenshots, optional portrait photo, Gemini QR URL, custom domain.

## Brand Commitments

- Brand name: **The Curious Builder**
- Owner: **Nathaniel Christian Susanto**
- Tagline: **Curious by Nature. Building with Purpose.**
- Approved design direction from `PRD.md`: **Immersive Editorial × Spacious Cinematic** (typography-driven, intentional whitespace, asymmetrical compositions, visual variety across sections, purposeful varied motion intensity).
- Prohibited patterns from `PRD.md`: generic SaaS landing pages, repetitive bento grids/project cards, excessive glassmorphism/blur, generic dark cyberpunk, unnecessary neon gradients, random particle backgrounds, floating 3D spheres, decorative grids/code snippets, generic AI illustrations, cursor gimmicks.
- Color palette and typography are intentionally open (max 1 primary sans-serif + 1 optional display/serif; dark-first is NOT mandatory). Must avoid clashing with or echoing Patawi BrewSpace's own warm cream/Playfair/terracotta identity.

## Evidence on Hand

- `PRD.md` (complete product requirements document).
- `CONTENT_VERIFICATION.md` (full audit ledger).
- **Vecta** (`https://github.com/Natvelniel/Vecta`, MIT, latest `v0.5.2`): verified pure-Rust workspace (`vecta-taxonomy`, `vecta-neural`, Tauri 2 + `rusqlite` SQLite WAL + `typst`), Vue 3.5 + TypeScript + Pinia + Tailwind v4, 23 domains / 917 skills / 238 roles, 6 native Rust scraper portals, optional Python/FastAPI worker, optional BYOK Gemini API, Android `arm64-v8a` APK released; Windows released in `v0.3.0`–`v0.3.1` (manual dispatch on `v0.5.2`); iOS prepared only. **Missing:** real UI screenshots.
- **Patawi BrewSpace** (`https://github.com/Natvelniel/PatawiBrewspace`, `https://patawi-brewspace-app.vercel.app`): verified Next.js 16 + React 19 + TypeScript + Tailwind v4 + Supabase/PostgreSQL (RLS) + Midtrans Core API QRIS adapter + Resend + Fonnte/Wablas + Upstash Redis + Cloudflare Turnstile + Vitest + Playwright. 14 SKUs verified live across 3 categories; product packaging photos & logos exist in repo; desktop live capture verified.
- **Certifications** (verified from original PDFs):
  - Foundational C# with Microsoft (freeCodeCamp & Microsoft, Oct 8, 2025; HTTP 200 verification link).
  - Gemini Academy for Higher Education Training and Certification (Google for Education & Paideia Educational Solutions, Sep 11, 2026, Jakarta; ID `GGLM26090251`; 24 JP across 12 synchronous modules).
- **Contact:** GitHub (`https://github.com/Natvelniel`), LinkedIn (`https://www.linkedin.com/in/nathaniel-christian-susanto/`), Email (`nathanielchristian1109@gmail.com`).
- **Absences (must not fabricate):** Vecta screenshots, business/user metrics, testimonials, awards, publications, portrait photo (unless supplied).

## Product Principles

1. **Proof over claims:** Every technical capability connects to verified repositories, live applications, or original certificates.
2. **Honesty as distinction:** Clearly separating implemented vs planned features, oversight vs execution roles, and intellectual curiosity vs professional expertise builds stronger credibility than inflation.
3. **Curiosity made visible:** Information architecture, pacing, and transitions embody `CURIOUS -> EXPLORE -> UNDERSTAND -> BUILD -> GROW`.
4. **Clarity before spectacle:** Recruiters grasp identity, work, and contact within ~30 seconds even with motion disabled or on mobile.

## Accessibility & Inclusion

- Semantic HTML, proper heading hierarchy, keyboard navigation, visible focus states, WCAG-sufficient contrast, meaningful alt text, touch-friendly targets, no hover-only critical information, and `prefers-reduced-motion` support.
- Tested across `1440px`, `1280px`, `1024px`, `768px`, `390px`, and `375px` viewports.
