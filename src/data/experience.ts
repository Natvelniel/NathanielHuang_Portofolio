export interface ExperienceEntry {
  id: string;
  year: string;
  title: string;
  role: string;
  organization: string | null;
  summary: string;
  points: string[];
  note?: string;
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "okap-2026",
    year: "2026",
    title: "OKAP 2026",
    role: "Chairperson",
    organization: "HMSI",
    summary:
      "Appointed as chairperson to lead committee preparation and execution for the new student orientation program.",
    points: [
      "Led an 11-member committee.",
      "Coordinated an orientation program for more than 40 new students.",
      "Collaborated with other organizational parties during preparation and execution.",
    ],
  },
  {
    id: "masasi-2026",
    year: "2026",
    title: "MASASI 2026",
    role: "Program Lead",
    organization: "HMSI",
    summary:
      "Oversaw the recruitment flow for the program from application intake through interviews.",
    points: [
      "Managed the recruitment process for the program.",
      "Coordinated application and interview stages.",
      "Six applicants participated, and all six were accepted.",
    ],
  },
  {
    id: "iscd-2026",
    year: "2026",
    title: "ISCD 2026",
    role: "Steering Committee",
    organization: "HMSI",
    summary:
      "Provided structured supervision and evaluation without taking over operational responsibilities.",
    points: [
      "Monitoring and progress tracking.",
      "Assessment and constructive feedback.",
      "General oversight.",
    ],
  },
  {
    id: "sysfest-2026",
    year: "2026",
    title: "Sysfest 2026",
    role: "Steering Committee",
    organization: null,
    summary:
      "Supported event quality through review, feedback, and supervisory oversight.",
    points: [
      "Monitoring and evaluation.",
      "Feedback and oversight.",
    ],
  },
  {
    id: "iscd-2025",
    year: "2025",
    title: "ISCD 2025",
    role: "Master of Ceremonies & Event Division",
    organization: "HMSI",
    summary:
      "Contributed to event planning and live facilitation within the event division.",
    points: [
      "Event concept development.",
      "Rundown and cue-card preparation.",
      "Master of Ceremonies responsibilities.",
      "Coordination with the event division.",
    ],
  },
  {
    id: "hmsi",
    year: "Org",
    title: "HMSI",
    role: "Anggota Sosial Mahasiswa",
    organization: "Himpunan Mahasiswa Sistem Informasi",
    summary: "Active member role listed accurately as recorded.",
    points: [],
  },
];
