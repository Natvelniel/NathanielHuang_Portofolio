export type FeatureStatus =
  | "Implemented"
  | "Implemented (Optional)"
  | "Implemented (Auth-Gated)"
  | "Partially Shipped"
  | "Planned / Prepared";

export interface ProjectFeature {
  name: string;
  summary: string;
  status: FeatureStatus;
  evidence: string;
}

export interface ProjectStackGroup {
  layer: string;
  items: string[];
}

export interface ProjectDecision {
  title: string;
  detail: string;
}

export const vectaCaseStudy = {
  slug: "vecta",
  title: "Vecta",
  category: "Career Intelligence Application",
  projectType: "Individual Project",
  tagline:
    "A local-first career intelligence application designed to discover vacancies, evaluate skill gaps, detect recruitment red flags, export ATS-oriented PDF resumes, and track applications directly on the user's device.",
  platforms: "Android (arm64-v8a APK released through v0.5.2) · Windows x64 (released in v0.3.0–v0.3.1; opt-in workflow on v0.5.2) · iOS (prepared, unreleased)",
  version: "v0.5.2",
  license: "MIT License",
  repoUrl: "https://github.com/Natvelniel/Vecta",
  releaseUrl: "https://github.com/Natvelniel/Vecta/releases/latest",
  facts: [
    { label: "Taxonomy", value: "23 domains · 917 skills · 238 roles" },
    { label: "Native Scrapers", value: "6 Rust portals (+ optional Python worker)" },
    { label: "Latest Release", value: "v0.5.2 · Nov 27, 2026" },
    { label: "License", value: "MIT · Solo GitHub contributor" },
  ],
  overview:
    "Vecta is a privacy-focused desktop and mobile application built around a pure-Rust engine wrapped in Tauri 2, local SQLite storage in WAL mode, and a Vue 3 TypeScript frontend. Core job discovery, skill extraction, semantic matching, PDF resume import, learning roadmaps, and Typst-based ATS PDF export operate locally without requiring cloud accounts or paid API keys. Optional generative workflows connect to Google Gemini through Bring-Your-Own-Key (BYOK).",
  problemContext:
    "Job seekers across Indonesian academic majors frequently face fragmented portals, noisy job descriptions padded with company boilerplate, opaque match criteria, and recruitment scams. Cloud-based tools often ask users to upload personal resumes or pay for recurring AI credits before delivering basic clarity.",
  productGoals: [
    "Keep personal CVs, saved vacancies, notes, and match vectors strictly inside local SQLite storage.",
    "Cover cross-disciplinary Indonesian majors and professions rather than only software engineering roles.",
    "Deliver core discovery, matching, red-flag checks, and ATS PDF export with zero mandatory external API keys.",
    "Offer optional BYOK generative AI workflows with rate limiting when users want deeper synthesis.",
  ],
  features: [
    {
      name: "Cross-Domain Skill Taxonomy (vecta-taxonomy)",
      summary:
        "Structured Indonesian and English taxonomy spanning 23 domain JSON files (917 skills, 238 roles) with section-aware extraction.",
      status: "Implemented",
      evidence: "crates/vecta-taxonomy/, shared/taxonomy/01..23 + roles_catalog.json",
    },
    {
      name: "Offline Multilingual Semantic Engine (vecta-neural)",
      summary:
        "Pure-Rust quantized INT8 embedding runtime, semantic index, and reranker supporting local matching without C++ ONNX dependencies.",
      status: "Implemented",
      evidence: "crates/vecta-neural/, core/local_embedder.rs, core/neural_xlmr.rs, core/reranker.rs",
    },
    {
      name: "Native Rust Multi-Portal Scraper",
      summary:
        "Concurrent worker pool (max 4 workers) with per-portal circuit breaker across JobStreet, LinkedIn, Kalibrr, Dealls, Karirhub, and Remotive.",
      status: "Implemented",
      evidence: "core/native_scraper/orchestrator.rs, portals/*.rs",
    },
    {
      name: "Deduplication & Recruitment Red-Flag Detection",
      summary:
        "Cross-portal job deduplication and heuristic recruitment scam / quality checks before vacancies enter the match feed.",
      status: "Implemented",
      evidence: "core/native_scraper/quality.rs, core/opportunity.rs",
    },
    {
      name: "CV Import, Multi-Profile Studio & Typst ATS Export",
      summary:
        "PDF resume import, master CV management, live A4 preview, profile switching, and single-column ATS PDF generation via embedded Typst using bundled Liberation Sans fonts.",
      status: "Implemented",
      evidence: "core/cv_import.rs, core/cv_export.rs, CvStudioView.vue, shared/templates/ats_classic.typ",
    },
    {
      name: "Application Pipeline, Local Roadmap & STAR Prep",
      summary:
        "Local Kanban-style application tracker, 0-token gap-based learning roadmap, and STAR interview prep prompts.",
      status: "Implemented",
      evidence: "ApplicationPipelineBoard.vue, core/roadmap_local.rs, core/interview_prep.rs",
    },
    {
      name: "Optional Python / FastAPI Scraper Fallback",
      summary:
        "Stateless local fallback worker covering Glints, Indeed, JobStreet, and LinkedIn via python-jobspy and FastAPI.",
      status: "Implemented (Optional)",
      evidence: "services/scraper-worker/app/",
    },
    {
      name: "Optional BYOK Google Gemini Copilot",
      summary:
        "Batch extraction, cover notes, gap analysis, and roadmaps cached locally with sliding-window rate limiting and desktop OS Credential Manager key storage.",
      status: "Implemented (Optional)",
      evidence: "core/gemini.rs, core/keychain.rs, shared/schemas/*.schema.json",
    },
    {
      name: "Windows Desktop Installers on Latest Tag (v0.5.2)",
      summary:
        "Windows NSIS (.exe), MSI, and portable ZIP shipped on v0.3.0 and v0.3.1; in v0.5.2 GitHub Actions builds Windows only when triggered manually via workflow_dispatch.",
      status: "Partially Shipped",
      evidence: ".github/workflows/release.yml & GitHub Releases",
    },
    {
      name: "iOS Build",
      summary:
        "Launcher icons and build-guide notes exist in the repository, though no signed .ipa artifact has been released.",
      status: "Planned / Prepared",
      evidence: "apps/client/src-tauri/icons/ios/, docs/mobile-build-guide.md",
    },
  ] satisfies ProjectFeature[],
  stack: [
    {
      layer: "Shell & IPC",
      items: ["Tauri 2", "tauri-specta", "tauri-plugin-opener"],
    },
    {
      layer: "Core Engine",
      items: ["Rust workspace (vecta-taxonomy, vecta-neural, vecta)", "Tokio", "reqwest (rustls-tls)", "scraper"],
    },
    {
      layer: "Storage & PDF",
      items: ["SQLite (WAL, rusqlite bundled)", "Typst / typst-pdf", "pdf-extract", "Liberation Sans (embedded)"],
    },
    {
      layer: "Offline AI & Search",
      items: ["tokenizers (fancy-regex)", "Quantized INT8 embeddings", "Aho-Corasick taxonomy matching"],
    },
    {
      layer: "Frontend Client",
      items: ["Vue 3.5", "TypeScript 5.7", "Pinia 2.3", "Vue Router 4.5", "Tailwind CSS v4", "Vite 6.1", "Vitest"],
    },
    {
      layer: "Optional Extensions",
      items: ["Python 3.11+ / FastAPI / python-jobspy", "Google Gemini API (BYOK)", "keyring (desktop OS vault)"],
    },
  ] satisfies ProjectStackGroup[],
  developmentProcess: [
    "Structured as a modular Cargo workspace separating taxonomy evaluation, neural indexing, and Tauri IPC commands from the Vue 3 client.",
    "Ordered SQLite WAL migrations (001 through 009) evolve schema support across job workflow tracking, offline AI vectors, opportunity intelligence, and portal expansion.",
    "Automated release pipeline on GitHub Actions signs and packages Android arm64-v8a APKs with SHA-256 checksums on every version tag.",
  ],
  decisions: [
    {
      title: "Pure-Rust Core Over Mandatory Python Sidecar",
      detail:
        "Moving scraping, embeddings, and PDF rendering into Rust eliminated external runtime setup for end users and enabled direct Android cross-compilation through Tauri 2. The FastAPI worker remains available strictly as an optional fallback.",
    },
    {
      title: "Documentation vs Source Reconciliation",
      detail:
        "During this portfolio audit, several README passages still reflected the earlier V3 specification (14 domains, Indeed RSS in native scraper, Inter/Roboto PDF fonts). This case study reflects the verified v0.5.2 codebase: 23 domains / 917 skills / 238 roles, 6 native Rust portals, and embedded Liberation Sans fonts.",
    },
    {
      title: "No Unverified Benchmark or Adoption Claims",
      detail:
        "The repository defines test-gate targets (such as Precision >= 0.95 and Recall >= 0.92 in crates/vecta-taxonomy/tests/benchmark.rs), so they are framed as repository verification gates rather than live user metrics. No user counts or market outcomes are claimed.",
    },
  ] satisfies ProjectDecision[],
  futureNote:
    "The repository documents potential cross-platform expansion (including iOS compilation steps in docs/mobile-build-guide.md) and manual Windows release packaging via workflow_dispatch on newer tags.",
} as const;

export const patawiCaseStudy = {
  slug: "patawi-brewspace",
  title: "Patawi BrewSpace",
  category: "Coffee Ordering & Operations Web App",
  projectType: "Fullstack Web Application",
  tagline:
    "A fullstack coffee ordering storefront and operational admin console for Patawi Coffee Roastery in Purwokerto Utara—built with Next.js 16, React 19, Supabase/PostgreSQL, and Midtrans Core API QRIS.",
  liveUrl: "https://patawi-brewspace-app.vercel.app/",
  repoUrl: "https://github.com/Natvelniel/PatawiBrewspace",
  facts: [
    { label: "Live Catalog", value: "14 SKUs across 3 categories" },
    { label: "Architecture", value: "Single-route customer SPA + /admin" },
    { label: "Stack", value: "Next.js 16 · React 19 · Supabase" },
    { label: "Contributions", value: "26 commits (sole GitHub contributor)" },
  ],
  overview:
    "Patawi BrewSpace serves both specialty coffee buyers and roastery operations inside one Next.js 16 codebase. Customers browse roasted coffee beans across 200g, 500g, and 1kg variants, configure grind profiles, manage carts and vouchers, calculate local courier or outlet pickup quotes, pay via dynamic QRIS, and track orders through a 6-stage flow. Staff operate an authenticated admin console for orders, atomic stock adjustments, product photo uploads, promo vouchers, and B2B wholesale member approvals.",
  productContext:
    "Built around the operational workflow of Patawi Coffee Roastery in Purwokerto Utara, Banyumas—covering retail home brewers, walk-in outlet pickups, and B2B cafe partners requiring differentiated wholesale pricing.",
  features: [
    {
      name: "Product Catalog (14 Verified Live SKUs)",
      summary:
        "Fetches live inventory via GET /api/catalog across Premium Espresso Blend (6), Komersial Espresso Blend (6), and Robusta (2) with pack variants, tasting notes, origin/elevation, and stock counts.",
      status: "Implemented",
      evidence: "Live audit 2026-12-27 & src/app/api/catalog/route.ts",
    },
    {
      name: "Instant Search, Filtering & Grind Guide",
      summary:
        "Client-side search across names, origins, and tasting notes; category tabs, roast pills, process/per-kg price/sort filter modal; plus a 4-profile Grind Guide modal.",
      status: "Implemented",
      evidence: "CatalogView.tsx, FilterModal.tsx, GrindGuideModal.tsx",
    },
    {
      name: "Cart & Dynamic Shipping Quote",
      summary:
        "Variant-and-grind cart state with inline notes, voucher input, and live POST /api/shipping/quote geofencing (in-house Purwokerto courier or outlet self pick-up).",
      status: "Implemented",
      evidence: "CartView.tsx & live shipping quote check",
    },
    {
      name: "Favorites / Wishlist",
      summary:
        "Immediate heart toggles working client-side when signed out and persisted via /api/favorites when authenticated.",
      status: "Implemented",
      evidence: "Live audit & src/app/api/favorites/route.ts",
    },
    {
      name: "Dynamic QRIS Payment Adapter",
      summary:
        "Environment-switched payment layer supporting simulator mode in staging and Midtrans Core API QRIS with SHA-512 webhook verification in production. Live payment submission was not executed during this audit.",
      status: "Implemented",
      evidence: "src/lib/adapters/payment.ts, src/app/api/webhooks/payment/route.ts",
    },
    {
      name: "6-Stage Order Tracking & Token Lookup",
      summary:
        "Live tracking interface with 10-second refresh, pickup PIN support, and guest lookup by Order ID plus access token.",
      status: "Implemented",
      evidence: "TrackingView.tsx, src/app/api/orders/lookup/route.ts",
    },
    {
      name: "Customer Profile, Addresses & B2B Member Flow",
      summary:
        "Auth-gated account tab with saved delivery addresses, brew preferences, and B2B wholesale membership request API reviewed inside /admin/members.",
      status: "Implemented (Auth-Gated)",
      evidence: "ProfileView.tsx, src/app/api/me/member-request/route.ts",
    },
    {
      name: "Operational Admin Console (/admin)",
      summary:
        "Dashboard overview, atomic order status transitions, product CRUD with Supabase Storage image uploads, stock movement ledger, vouchers, beta logs, and store settings.",
      status: "Implemented (Auth-Gated)",
      evidence: "src/app/admin/*, src/app/api/admin/*",
    },
  ] satisfies ProjectFeature[],
  stack: [
    {
      layer: "Framework & UI",
      items: ["Next.js 16.5.1 (App Router)", "React 19.3.1", "TypeScript 5.9.3", "Tailwind CSS v4", "Phosphor Icons"],
    },
    {
      layer: "Database, Auth & Storage",
      items: ["PostgreSQL / Supabase", "Row-Level Security (migrations 001–010)", "Supabase Storage (product-images)"],
    },
    {
      layer: "Payments & Comms",
      items: ["Midtrans Core API QRIS adapter", "Resend email invoices", "Fonnte / Wablas WhatsApp adapter", "qrcode", "zod"],
    },
    {
      layer: "Security & Quality",
      items: ["Upstash Redis rate limiting", "Cloudflare Turnstile", "CSP & security headers", "Vitest", "Playwright E2E"],
    },
    {
      layer: "Deployment",
      items: ["Vercel (sin1 region)", "Optional Docker + Caddy VPS setup documented"],
    },
  ] satisfies ProjectStackGroup[],
  decisions: [
    {
      title: "Fail-Closed Staging vs Production Adapters",
      detail:
        "Rather than scattering demo switches across routes, payment, WhatsApp, rate-limiting, and Turnstile adapters validate explicitly at runtime—refusing to boot in APP_ENV=production if simulator drivers or weak secrets remain.",
    },
    {
      title: "One-File Bootstrap & Client Handover Readiness",
      detail:
        "Migrations 001–010 are consolidated into supabase/bootstrap_all.sql alongside HANDOFF.md, docs/HANDOVER.md, and docs/UAT_CHECKLIST.md so a roastery operator can stand up a fresh environment cleanly.",
    },
    {
      title: "Observed Live App Caveats",
      detail:
        "The customer storefront operates as a single-route SPA on / (direct subpaths like /katalog return 404 while legacy routes like /menu redirect to tabs). Hero copy also references nationwide shipping even though checkout currently enforces Purwokerto in-house courier geofencing or outlet pickup. Documented transparently rather than hidden.",
    },
  ] satisfies ProjectDecision[],
  contributionNote:
    "Repository commit history lists Natvelniel as the sole GitHub contributor (26 commits). No business revenue, customer counts, or order volume metrics are published here.",
  gallery: [
    {
      src: "/images/patawi/fijne-dag.jpg",
      alt: "Patawi Coffee Roastery Fijne Dag packaging photography",
      caption: "Fijne Dag line — Premium Espresso Blend (6 SKUs · 200g, 500g, 1kg)",
    },
    {
      src: "/images/patawi/mazzel-dragger.jpg",
      alt: "Patawi Coffee Roastery Mazzel Dragger packaging photography",
      caption: "Mazzel Dragger line — Komersial Espresso Blend (6 SKUs · 1kg)",
    },
    {
      src: "/images/patawi/robusta.jpg",
      alt: "Patawi Coffee Roastery Robusta packaging photography",
      caption: "Robusta line — Natural process (2 SKUs · 200g, 500g, 1kg)",
    },
  ],
} as const;
