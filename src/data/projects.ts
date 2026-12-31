export interface Project {
  id: string;
  name: string;
  /** Who made it and how far it is. Say so when a film shows a design or sample data. */
  status: string;
  title: string;
  text: string;
  stack: string[];
  film: { src: string; poster: string; label: string; shape: "phone" | "wide"; width: number; height: number };
  /** Which pair of lights shows behind the page. See src/components/layout/Backdrop.tsx. */
  glow: "violet" | "sky" | "green";
  site?: string;
  code?: string;
}

/** Omar's own projects, in the order they are shown. */
export const projects: Project[] = [
  {
    id: "turning-page",
    name: "Turning Page",
    status: "Live website, I'm the only developer",
    title: "Hold a verse, and see what the books say about it.",
    text: "A Quran reading site in several languages. Ask about a verse, and AI writes the explanation from more than 10 source books.",
    stack: ["Next.js", "TypeScript", "Supabase", "RAG"],
    film: {
      src: "/films/turning-page.mp4",
      poster: "/films/turning-page.webp",
      label: "A reader holds a verse, picks Deepen, and an explanation appears.",
      shape: "phone",
      width: 390,
      height: 780,
    },
    glow: "violet",
    site: "https://www.turningpage.org",
  },
  {
    id: "cv-builder",
    name: "CV Builder",
    status: "Free website, my own project",
    title: "Change the look, keep the words.",
    text: "Make a CV in Arabic, English or both, and download it as a PDF. There is no account, and the CV never leaves your device.",
    stack: ["TypeScript", "Vite", "Playwright"],
    film: {
      src: "/films/cv-builder.mp4",
      poster: "/films/cv-builder.webp",
      label: "One sample CV changes between five templates, then switches to Arabic.",
      shape: "wide",
      width: 1280,
      height: 800,
    },
    glow: "sky",
    site: "https://my-cv-builder.pages.dev",
    code: "https://github.com/omarelsaid20/cv_builder",
  },
  {
    id: "shop",
    name: "Online shop",
    status: "In progress. The film shows the design, with sample products",
    title: "Find the cabinet handle that fits the holes you have.",
    text: "An Arabic shop for home and furniture brands in Egypt. Prices drop when you buy more, and you pay cash at the door.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
    film: {
      src: "/films/shop.mp4",
      poster: "/films/shop.webp",
      label: "A shopper picks a handle by size and colour, and the price drops at 10 pieces.",
      shape: "phone",
      width: 468,
      height: 864,
    },
    glow: "green",
  },
];

/** Omar's part of company products. Never show the companies' private screens here. */
export const teamWork = [
  {
    company: "Carpass.ai",
    drawing: "call",
    title: "A customer calls, and an AI agent picks up.",
    text: "I built 8 chat and voice sales agents and 2 that work over the phone.",
    parts: ["Live calls", "Knowledge search", "Card and direct debit payments"],
  },
  {
    company: "Narralabs.ai",
    drawing: "report",
    title: "A session goes in, and a report comes out.",
    text: "I'm building NarraOS, a healthcare screening platform, and use Claude to write the reports.",
    parts: ["Patient reports", "Session summaries", "Case management", "Appointments"],
  },
] as const;
