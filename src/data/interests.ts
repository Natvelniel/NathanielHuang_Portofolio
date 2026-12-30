export interface InterestField {
  id: string;
  index: string;
  title: string;
  description: string;
  topics: string[];
  direction: "left" | "up" | "right";
}

export const INTEREST_FIELDS: InterestField[] = [
  {
    id: "ai-intelligent-systems",
    index: "01",
    title: "AI & Intelligent Systems",
    description:
      "Exploring how software systems reason, assist human workflows, and collaborate across complex tasks.",
    topics: [
      "Generative AI",
      "Agentic AI",
      "Multi-agent systems",
      "AI-assisted software development",
      "Human interaction with intelligent systems",
    ],
    direction: "left",
  },
  {
    id: "human-and-society",
    index: "02",
    title: "Human & Society",
    description:
      "Looking beyond code to notice how people behave, organize into groups, and interact with shared environments.",
    topics: [
      "Human behavior",
      "Collective behavior",
      "Social structures",
      "Anthropology",
      "Individuals and their environments",
    ],
    direction: "up",
  },
  {
    id: "philosophy",
    index: "03",
    title: "Philosophy",
    description:
      "Asking foundational questions about what exists, how we know, what we value, and how meaning takes shape.",
    topics: [
      "Ontology",
      "Epistemology",
      "Axiology",
      "Nietzsche",
      "Existential philosophy",
      "Knowledge, values, and human experience",
    ],
    direction: "right",
  },
];
