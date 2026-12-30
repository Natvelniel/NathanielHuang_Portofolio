export interface NavItem {
  id: string;
  label: string;
  href: string;
  surface: "light" | "dark";
}

export const PROFILE = {
  brand: "The Curious Builder",
  name: "Nathaniel Christian Susanto",
  role: "Software & Product Builder",
  tagline: "Curious by Nature. Building with Purpose.",
  taglineLines: ["Curious by Nature.", "Building with Purpose."] as const,
  heroSupport:
    "Exploring ideas, understanding systems, and building digital experiences through software and analytical thinking.",
  brandStatement:
    "I enjoy exploring how things work, understanding the problems behind them, and turning ideas into practical digital experiences.",
  academic: {
    program: "Information Systems",
    university: "Universitas Kristen Duta Wacana",
    concentration: "Data Analytics",
  },
  themes: [
    "Curiosity",
    "Exploration",
    "Creation",
    "Understanding",
    "Growth",
  ] as const,
  about: {
    statementPrefix: "Building software by first",
    statementAccent: "understanding the system",
    statementSuffix: "and the people inside it.",
    paragraphs: [
      "I am an Information Systems student at Universitas Kristen Duta Wacana, currently focused on exploring the intersection of software development, analytical thinking, and technology.",
      "I enjoy understanding how systems work, identifying the problems behind them, and translating ideas into practical digital experiences.",
      "Beyond technology, I am also interested in human behavior, social structures, and philosophy. These interests shape how I approach problems, interpret information, and think about the systems people interact with.",
    ],
    highlight:
      "Curiosity gives a project its question. Engineering and analysis give it shape.",
  },
  contact: {
    headlineLines: ["Let's Build", "Something Meaningful."] as const,
    support:
      "Have an interesting idea, a project to discuss, or an opportunity to collaborate? I would be glad to connect.",
    email: null as string | null,
    github: "https://github.com/Natvelniel",
    linkedin: "https://www.linkedin.com/in/nathaniel-christian-susanto/",
  },
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "about", label: "About", href: "#about", surface: "light" },
  { id: "capabilities", label: "Capabilities", href: "#capabilities", surface: "light" },
  { id: "projects", label: "Projects", href: "#projects", surface: "dark" },
  { id: "experience", label: "Experience", href: "#experience", surface: "light" },
  { id: "exploration", label: "Exploration", href: "#exploration", surface: "light" },
  { id: "contact", label: "Contact", href: "#contact", surface: "dark" },
] as const;
