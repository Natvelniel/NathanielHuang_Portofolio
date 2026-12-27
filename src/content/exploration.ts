export interface ExplorationTopic {
  id: string;
  title: string;
  question: string;
  themes: string[];
  reflection: string;
}

export const explorationTopics: ExplorationTopic[] = [
  {
    id: "ai-systems",
    title: "AI & Intelligent Systems",
    question: "How do software tools change when reasoning becomes composable?",
    themes: [
      "Generative AI",
      "Agentic AI",
      "Multi-agent systems",
      "AI-assisted software development",
    ],
    reflection:
      "I follow how modern AI workflows move from isolated prompts toward structured tools, local embeddings, and multi-step orchestration—while staying skeptical about reliability, privacy, and where human judgment still belongs.",
  },
  {
    id: "human-society",
    title: "Human & Society",
    question: "Why do systems work technically yet still fail in real groups?",
    themes: [
      "Human behavior",
      "Collective behavior",
      "Social structures",
      "Anthropology",
    ],
    reflection:
      "Reading about behavior, culture, and social organization keeps technical work grounded. Software always enters an existing web of habits, incentives, and trust rather than an empty room.",
  },
  {
    id: "philosophy",
    title: "Philosophy",
    question: "What counts as knowing something well enough to act on it?",
    themes: [
      "Epistemology",
      "Ontology",
      "Axiology",
      "Existential philosophy",
      "Human experience & society",
    ],
    reflection:
      "Philosophical inquiry sharpens how I define terms, examine assumptions, and distinguish evidence from confidence—habits that matter equally when writing software or interpreting data.",
  },
];
