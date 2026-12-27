export interface SkillTier {
  tier: "Used in Projects" | "Familiar" | "Currently Exploring";
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export const skillTiers: SkillTier[] = [
  {
    tier: "Used in Projects",
    summary:
      "Technologies directly verified in shipped repositories, live applications, or coursework codebases.",
    items: [
      { name: "TypeScript & JavaScript", context: "Vecta, Patawi BrewSpace" },
      { name: "React & Next.js", context: "Patawi BrewSpace (Next.js 16, React 19)" },
      { name: "Vue 3 & Pinia", context: "Vecta desktop & mobile client" },
      { name: "Tailwind CSS", context: "Vecta (v4), Patawi BrewSpace (v4)" },
      { name: "Rust", context: "Vecta core engine, taxonomy & neural crates" },
      { name: "Tauri 2", context: "Vecta cross-platform shell & Android APK" },
      { name: "SQLite", context: "Vecta (rusqlite WAL), ProgMob_UTS (EF Core)" },
      { name: "PostgreSQL / Supabase", context: "Patawi BrewSpace (RLS, Auth, Storage)" },
      { name: "Python & FastAPI", context: "Vecta optional scraper worker, Capstone scripts" },
      { name: "C#", context: "ProgMob_UTS (.NET API / MAUI) & Microsoft cert" },
      { name: "Gemini API (BYOK)", context: "Vecta optional AI copilot, Gemini Academy" },
      { name: "Git & GitHub Actions", context: "Repository workflows & Vecta release CI" },
    ],
  },
  {
    tier: "Familiar",
    summary:
      "Languages, tools, and environments encountered in smaller projects or coursework without claiming advanced mastery.",
    items: [
      { name: "PHP", context: "EVChargeHub-App authentication scripts" },
      { name: "Vitest & Playwright", context: "Test suites present in Vecta & Patawi" },
      { name: "Docker & Caddy", context: "Deployment configuration in Patawi BrewSpace" },
      { name: "SQL & Relational Modeling", context: "Information Systems coursework & migrations" },
    ],
  },
  {
    tier: "Currently Exploring",
    summary:
      "Areas of active learning and intellectual investigation rather than finished production qualifications.",
    items: [
      { name: "Data Analytics", context: "UKDW academic concentration" },
      { name: "Agentic AI & Multi-Agent Systems", context: "Workflow patterns & AI-assisted building" },
      { name: "Offline / Local-First Software", context: "Quantized embeddings & local data ownership" },
      { name: "Product Architecture & UX Craft", context: "Editorial clarity, systems & accessibility" },
    ],
  },
];

export const skillOmissionNote =
  "Candidate items listed in the PRD without public repository evidence (such as Laravel, MySQL, Oracle RDBMS, and specific editor/design tools) are held back until confirmed by the owner rather than claimed here.";
