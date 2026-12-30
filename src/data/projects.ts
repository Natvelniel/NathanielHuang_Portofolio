export interface ProjectFeature {
  title: string;
  detail: string;
  status: "implemented" | "optional" | "auth-gated" | "partial";
}

export const VECTA_PROJECT = {
  index: "01",
  name: "Vecta",
  type: "Personal Project",
  role: "Individual Project",
  version: "v0.5.2",
  repository: "https://github.com/Natvelniel/Vecta.git",
  releaseUrl: "https://github.com/Natvelniel/Vecta/releases/latest",
  license: "MIT License",
  iconSrc: "/images/projects/vecta-icon.png",
  tagline:
    "A local-first desktop and mobile career intelligence application that helps job seekers explore opportunities, understand skill gaps, and manage applications privately on-device.",
  overview:
    "Built as an individual exploration of local-first architecture, Vecta brings together multi-portal job discovery, structured skill extraction, offline multilingual embeddings, recruitment red-flag detection, ATS-oriented PDF resume export, and optional BYOK AI workflows without requiring cloud storage or mandatory API keys.",
  architecture: [
    { layer: "Desktop & Mobile Shell", items: ["Tauri 2", "Windows x64", "Android arm64-v8a"] },
    { layer: "Core Engine", items: ["Rust workspace", "vecta-taxonomy crate", "vecta-neural crate"] },
    { layer: "Client Interface", items: ["Vue 3.5", "TypeScript", "Pinia", "Vue Router", "Tailwind CSS v4"] },
    { layer: "Persistence", items: ["SQLite WAL (rusqlite)", "Ordered migrations 001 to 009"] },
    { layer: "Offline NLP & PDF", items: ["Aho-Corasick extractor", "INT8 multilingual embeddings", "Embedded Typst PDF"] },
    { layer: "Discovery & Optional AI", items: ["Native Rust scrapers", "Optional Python/FastAPI worker", "Optional Gemini BYOK"] },
  ],
  capabilities: [
    {
      title: "Multi-Portal Job Discovery",
      detail: "Native Rust scrapers for JobStreet, LinkedIn Guest, Kalibrr, Dealls, and Indeed RSS with cross-portal deduplication.",
      status: "implemented",
    },
    {
      title: "Skill Extraction & Taxonomy",
      detail: "Pure-Rust Aho-Corasick extractor across structured Indonesian and English domain packs with section-aware parsing.",
      status: "implemented",
    },
    {
      title: "Offline Semantic Matching",
      detail: "Quantized INT8 multilingual embedding runtime (potion-multilingual-128M, 256-dim) running locally on-device.",
      status: "implemented",
    },
    {
      title: "Red-Flag & Scam Detection",
      detail: "Automated screening for suspicious Indonesian recruitment postings alongside cross-portal duplicate collapsing.",
      status: "implemented",
    },
    {
      title: "CV Import & ATS PDF Studio",
      detail: "Local PDF resume import and Master CV management with single-column ATS PDF export powered by embedded Typst.",
      status: "implemented",
    },
    {
      title: "Application Pipeline & Prep",
      detail: "Track stages from Baru and Disimpan to Dilamar, Interview, Offer, Ditolak, and Disembunyikan with notes and reminders.",
      status: "implemented",
    },
    {
      title: "Python Scraper Worker",
      detail: "Optional FastAPI + python-jobspy fallback service for users who prefer running a local worker.",
      status: "optional",
    },
    {
      title: "Gemini BYOK Copilot",
      detail: "Optional user-keyed batch extraction, cover note copilot, deep gap analysis, and learning roadmaps via OS keyring.",
      status: "optional",
    },
  ] as ProjectFeature[],
  placeholders: [
    {
      id: "vecta-desktop",
      label: "SCREENSHOT PENDING: Vecta Desktop",
      caption: "Jobs feed, semantic match score panel, and gap analysis view. No mockups are shown; genuine capture pending.",
      aspect: "16/10" as const,
    },
    {
      id: "vecta-studio",
      label: "SCREENSHOT PENDING: Vecta CV Studio",
      caption: "Master CV workspace and embedded Typst ATS preview. Genuine capture pending.",
      aspect: "4/3" as const,
    },
  ],
} as const;

export const PATAWI_PROJECT = {
  index: "02",
  name: "Patawi BrewSpace",
  type: "Fullstack Web Application",
  role: "Fullstack Development",
  location: "Purwokerto Utara, Indonesia",
  liveUrl: "https://patawi-brewspace-app.vercel.app/",
  tagline:
    "A specialty coffee ordering web application designed for discovering roasted espresso blends and managing a direct ordering workflow for home brewers and cafes.",
  overview:
    "Patawi BrewSpace presents a coffee roastery catalog with live product search, filtering by roast and process profile, weight and grind selection, cart and guest checkout workflows, favorites, and account-gated tracking and B2B membership access.",
  stackNote:
    "Technology stack is not publicly disclosed on the live deployment and remains unverified until confirmed against the project repository.",
  features: [
    {
      title: "Product Catalogue",
      detail: "14 public roasted coffee products across Premium Espresso Blend, Komersial Espresso Blend, and Robusta categories.",
      status: "implemented",
    },
    {
      title: "Live Search & Multi-Facet Filter",
      detail: "Instant keyword search, category tabs, roast profile pills, process filters, price-per-kg range, and sort controls.",
      status: "implemented",
    },
    {
      title: "Product Detail & Grind Guide",
      detail: "Tasting metrics, weight options (200g, 500g, 1kg), grind profile selector, stock readout, and interactive grind guide modal.",
      status: "implemented",
    },
    {
      title: "Cart & Guest Checkout",
      detail: "Two-step cart and guest ordering workflow with quantity/note edits, voucher input, and In-House courier vs outlet pickup toggle.",
      status: "implemented",
    },
    {
      title: "Favorites",
      detail: "Product heart toggles work publicly and populate the saved favorites list inside the profile view.",
      status: "implemented",
    },
    {
      title: "Order Tracking",
      detail: "Reachable tracking view with live refresh cue and Order ID + token lookup form (full order status requires a real token).",
      status: "partial",
    },
    {
      title: "Customer Profile & B2B Membership",
      detail: "Saved addresses, cross-device order history, and B2B partner pricing references are gated behind account sign-in.",
      status: "auth-gated",
    },
  ] as ProjectFeature[],
  screenshots: [
    {
      src: "/images/projects/patawi-home.png",
      alt: "Patawi BrewSpace live homepage showing the Sangrai Segar Mingguan hero banner, roast highlights strip, and coffee line categories",
      caption: "Live homepage capture from patawi-brewspace-app.vercel.app",
      width: 1280,
      height: 800,
    },
    {
      src: "/images/projects/patawi-catalogue.png",
      alt: "Patawi BrewSpace live coffee catalogue showing live search, filter button, category tabs, and Fijne Dag espresso blend products",
      caption: "Live catalogue view featuring search, category filters, and product cards",
      width: 1280,
      height: 800,
    },
  ],
} as const;
