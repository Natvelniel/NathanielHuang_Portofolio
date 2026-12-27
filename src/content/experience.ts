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
  verificationNote?: string;
}

export const experienceEntries: ExperienceEntry[] = [
  {
    period: "2026",
    organization: "OKAP 2026 — HMSI",
    role: "Chairperson",
    authorityType: "Operational Leadership",
    description:
      "Led the student orientation committee, coordinating planning and execution across divisions.",
    verificationNote:
      "Exact event dates and participant counts (previously noted as 11-member committee and >40 new students) are awaiting final confirmation before hard publication.",
  },
  {
    period: "2026",
    organization: "MASASI 2026",
    role: "Program Lead",
    authorityType: "Program Lead",
    description:
      "Managed recruitment flow and coordinated interview processes for program onboarding.",
    verificationNote:
      "Exact dates and applicant totals are awaiting final owner confirmation.",
  },
  {
    period: "2026",
    organization: "ISCD 2026",
    role: "Steering Committee",
    authorityType: "Oversight (Non-Operational)",
    description:
      "Provided monitoring, assessment, structured feedback, and oversight without taking over day-to-day operational execution.",
  },
  {
    period: "2026",
    organization: "Sysfest 2026",
    role: "Steering Committee",
    authorityType: "Oversight (Non-Operational)",
    description:
      "Provided monitoring, evaluation, feedback, and oversight in an advisory capacity distinct from operational leadership.",
  },
  {
    period: "2025",
    organization: "ISCD 2025",
    role: "Master of Ceremony & Event Division",
    authorityType: "Event & MC",
    description:
      "Contributed to event concept, rundown preparation, cue cards, cross-division coordination, and live MC duties.",
  },
  {
    period: "Ongoing",
    organization: "HMSI",
    role: "Anggota Sosial Mahasiswa",
    authorityType: "Member Role",
    description:
      "Listed by verified role title only until specific responsibilities are documented.",
  },
];
