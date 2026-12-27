export const profile = {
  brand: "The Curious Builder",
  name: "Nathaniel Christian Susanto",
  tagline: "Curious by Nature. Building with Purpose.",
  positioning: "Software & Product Builder",
  university: "Universitas Kristen Duta Wacana (UKDW)",
  city: "Yogyakarta, Indonesia",
  degree: "Information Systems",
  concentration: "Data Analytics",
  email: "nathanielchristian1109@gmail.com",
  links: {
    github: "https://github.com/Natvelniel",
    linkedin: "https://www.linkedin.com/in/nathaniel-christian-susanto/",
  },
  philosophy: [
    {
      step: "01",
      label: "Curious",
      note: "Start from an honest question about how a system or problem works.",
      practice:
        "Questioning why private CV workflows push job seekers into cloud trackers instead of local-first tools.",
      anchor: "Vecta · Problem Framing",
    },
    {
      step: "02",
      label: "Explore",
      note: "Read across domains, test assumptions, and inspect tools directly.",
      practice:
        "Inspecting native Rust scrapers, taxonomy files, and 6 portal adapters directly from source code.",
      anchor: "6 Rust Portals · 23 Domains",
    },
    {
      step: "03",
      label: "Understand",
      note: "Separate verified mechanics from surface appearance.",
      practice:
        "Auditing SQLite WAL schemas, Supabase RLS rules, and offline INT8 embedding tradeoffs before scaling.",
      anchor: "SQLite WAL · Supabase RLS",
    },
    {
      step: "04",
      label: "Build",
      note: "Turn structured understanding into durable, usable software.",
      practice:
        "Shipping end-to-end systems—desktop releases, Android APK builds, and a live QRIS coffee storefront.",
      anchor: "Vecta v0.5.2 · Patawi Live",
    },
    {
      step: "05",
      label: "Grow",
      note: "Document tradeoffs, audit reality, and keep learning in public.",
      practice:
        "Keeping honest documentation, formal certifications, and iterative revisions grounded in real usage.",
      anchor: "Microsoft C# · Gemini Academy",
    },
  ],
  aboutParagraphs: [
    "I am an Information Systems student at Universitas Kristen Duta Wacana (UKDW) in Yogyakarta with a concentration in Data Analytics. Most of my work sits at the intersection of software development, structured analytical thinking, and practical product problem solving.",
    "I do not view technology as a checklist of languages to collect. Curiosity usually comes first—wanting to understand why a hiring workflow breaks down, how a local-first engine can operate without cloud lock-in, or how a coffee roastery turns daily roasting orders into a reliable web system.",
    "Outside software engineering, I am drawn to how intelligent systems evolve, how people behave in groups, and the philosophical questions behind knowledge and meaning. Those interests stay personal explorations rather than formal qualifications, yet they quietly shape how I frame problems and design software.",
  ],
} as const;
