export type SkillStatus = "used" | "familiar" | "exploring";

export interface SkillItem {
  name: string;
  status: SkillStatus;
  evidence: string;
  verified?: boolean;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export const SKILL_STATUS_META: Record<
  SkillStatus,
  { label: string; shortLabel: string; description: string }
> = {
  used: {
    label: "Used in Projects",
    shortLabel: "Used in Projects",
    description: "Direct implementation experience verified in project code.",
  },
  familiar: {
    label: "Familiar",
    shortLabel: "Familiar",
    description: "Studied or used in a limited context (verification pending).",
  },
  exploring: {
    label: "Currently Exploring",
    shortLabel: "Exploring",
    description: "Actively investigated through prototypes, reading, and experiments.",
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    summary:
      "Core languages used for desktop cores, web interfaces, scripting pipelines, and coursework exploration.",
    items: [
      { name: "Rust", status: "used", evidence: "Vecta core engine, taxonomy & neural crates", verified: true },
      { name: "TypeScript", status: "used", evidence: "Vecta Vue client & web tooling", verified: true },
      { name: "Python", status: "used", evidence: "Vecta optional scraper worker & model scripts", verified: true },
      { name: "JavaScript", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
      { name: "C#", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
      { name: "PHP", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend & Application Development",
    summary:
      "Local-first application cores, API workers, and structured multi-layer software architecture.",
    items: [
      { name: "Rust-based application development", status: "used", evidence: "Tauri 2 backend, scrapers, Typst PDF engine in Vecta", verified: true },
      { name: "FastAPI", status: "used", evidence: "Vecta optional scraper-worker service", verified: true },
      { name: "Application architecture", status: "used", evidence: "Modular Rust workspace + IPC contract in Vecta", verified: true },
      { name: "API development", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
      { name: "Laravel", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
    ],
  },
  {
    id: "frontend",
    index: "03",
    title: "Frontend Development",
    summary:
      "Component-driven, typed interfaces built for clarity, responsiveness, and desktop/mobile parity.",
    items: [
      { name: "Vue 3", status: "used", evidence: "Vecta client with Pinia, Vue Router & Tailwind v4", verified: true },
      { name: "TypeScript", status: "used", evidence: "Typed IPC bindings, stores & views in Vecta", verified: true },
      { name: "Responsive web interfaces", status: "used", evidence: "Desktop & mobile layout support in Vecta & Patawi", verified: true },
      { name: "JavaScript", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
    ],
  },
  {
    id: "database",
    index: "04",
    title: "Database",
    summary:
      "Relational modeling and embedded local-first persistence across structured schemas and migrations.",
    items: [
      { name: "SQLite", status: "used", evidence: "Local WAL database with ordered migrations in Vecta", verified: true },
      { name: "MySQL", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
      { name: "Oracle RDBMS", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
    ],
  },
  {
    id: "tools",
    index: "05",
    title: "Tools & Development Environment",
    summary:
      "Version control, collaborative repositories, editors, and interface design tooling.",
    items: [
      { name: "Git", status: "used", evidence: "Active repository workflow & release tags", verified: true },
      { name: "GitHub", status: "used", evidence: "Source hosting & release workflows for Vecta", verified: true },
      { name: "Visual Studio Code", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
      { name: "Visual Studio", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
      { name: "Figma", status: "familiar", evidence: "Candidate inventory (verify usage scope)" },
    ],
  },
  {
    id: "ai-systems",
    index: "06",
    title: "AI Integration & Intelligent Systems",
    summary:
      "Practical AI-assisted application workflows, offline semantic models, and optional user-keyed APIs.",
    items: [
      { name: "Gemini API", status: "used", evidence: "Optional BYOK Gemini integration in Vecta", verified: true },
      { name: "BYOK integration", status: "used", evidence: "OS Credential Manager keyring storage in Vecta", verified: true },
      { name: "AI-assisted application workflows", status: "used", evidence: "Batched extraction, gap analysis & cover note copilot", verified: true },
      { name: "Generative AI exploration", status: "exploring", evidence: "Ongoing applied study & prototyping" },
      { name: "Agentic AI exploration", status: "exploring", evidence: "Ongoing conceptual & workflow exploration" },
    ],
  },
];
