export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
  details: string;
  credentialId?: string;
  verifyUrl?: string;
}

export const certifications: CertificationItem[] = [
  {
    title: "Foundational C# with Microsoft",
    issuer: "freeCodeCamp & Microsoft",
    issued: "October 8, 2025",
    details:
      "Developer Certification signed by Quincy Larson (Executive Director, freeCodeCamp.org) and Julia Liuson (President, Microsoft Developer Division).",
    verifyUrl:
      "https://freecodecamp.org/certification/nathanielchristiansusanto/foundational-c-sharp-with-microsoft",
  },
  {
    title: "Gemini Academy for Higher Education Training and Certification",
    issuer: "Google for Education & Paideia Educational Solutions",
    issued: "September 11, 2026 · Jakarta",
    credentialId: "GGLM26090251",
    details:
      "Certificate of Completion totaling 24 learning hours (24 JP) across 12 synchronous modules covering Gemini and NotebookLM workflows, research, and AI-assisted study.",
  },
];
