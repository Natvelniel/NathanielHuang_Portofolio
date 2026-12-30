export interface ExperienceEntry {
  period: string;
  organization: string;
  role: string;
  authorityType:
    | "Operational Leadership"
    | "Program Lead"
    | "Oversight (Non-Operational)"
    | "Event & MC"
    | "Member Role";
  description: string;
}

export const experienceEntries: ExperienceEntry[] = [
  {
    period: "2026",
    organization: "OKAP 2026 — HMSI (Information Systems Student Association)",
    role: "Chairperson",
    authorityType: "Operational Leadership",
    description:
      "Led the student orientation committee, coordinating planning and execution across event divisions.",
  },
  {
    period: "2026",
    organization: "MASASI 2026 — UKDW Student Program",
    role: "Program Lead",
    authorityType: "Program Lead",
    description:
      "Managed recruitment flow and coordinated interview processes for program onboarding.",
  },
  {
    period: "2026",
    organization: "ISCD 2026 — Information Systems Event",
    role: "Steering Committee",
    authorityType: "Oversight (Non-Operational)",
    description:
      "Provided monitoring, assessment, structured feedback, and oversight without taking over day-to-day operational execution.",
  },
  {
    period: "2026",
    organization: "Sysfest 2026 — Faculty Tech Event",
    role: "Steering Committee",
    authorityType: "Oversight (Non-Operational)",
    description:
      "Provided monitoring, evaluation, feedback, and oversight in an advisory capacity distinct from operational leadership.",
  },
  {
    period: "2025",
    organization: "ISCD 2025 — Information Systems Event",
    role: "Master of Ceremony & Event Division",
    authorityType: "Event & MC",
    description:
      "Contributed to event concept, rundown preparation, cue cards, cross-division coordination, and live MC duties.",
  },
  {
    period: "Ongoing",
    organization: "HMSI — Information Systems Student Association",
    role: "Student Social Affairs Member (Anggota Sosial Mahasiswa)",
    authorityType: "Member Role",
    description:
      "Active member supporting student community and social affairs initiatives within the Information Systems student association.",
  },
];
