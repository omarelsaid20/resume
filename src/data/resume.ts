export const personalInfo = {
  name: "Omar Elsaid",
  title: "Full-Stack Developer",
  email: "omar.aboobia@gmail.com",
  phone: "+201012052557",
  linkedin: "https://linkedin.com/in/omar-elsaid-23612018a",
  github: "https://github.com/omarelsaid20",
  location: "Egypt",
};

/** The words at the top of the home page and in the About section. */
export const opening = {
  headline: ["I'm Omar.", "I build the whole product."],
  intro: "The screen you touch, the server behind it, and the AI inside. I'm a full-stack developer in Egypt, working remotely.",
  about: "I'm a full-stack developer from Egypt. I work remotely, with teams in Riyadh and London. I take a feature from the database to the screen, and lately most of them have AI inside.",
};

export const profile = `Full-stack developer who builds and ships production web applications end to end with Node.js and React.js, with hands-on experience building AI agent-driven products — chat and voice agents, RAG pipelines, Google ADK, and Vertex AI — alongside traditional fullstack development. Strong across the modern JavaScript/TypeScript stack — React.js, Next.js, NestJS, and Express.js — with solid command of REST API design, relational and NoSQL databases (MySQL, MongoDB, Supabase, Convex), and Git-based collaboration. Comfortable owning features from the database and API layer through to responsive, high-performance UIs, and effective working in fast-paced, cross-functional teams.`;

export const achievements = [
  "Building NarraOS, a healthcare screening platform end-to-end with Next.js, Node.js, Convex, and Better Auth.",
  "Using the Claude API at Narralabs.ai to generate patient reports and summarize sessions.",
  "Built and shipped 10 AI sales agents (8 chat & voice, 2 phone-call) using Google ADK, Vertex AI, RAG pipelines, Claude, and OpenAI APIs.",
  "Sole developer of turningpage.org, a live, multilingual Quran reading app built with Next.js, optimized for search, with a RAG pipeline over more than 10 source books.",
  "Integrated real-time phone communications with Twilio and automated billing with Stripe & GoCardless.",
  "Designed scalable frontend architectures, reusable component systems, and custom hooks across multiple production products.",
];

export const education = {
  degree: "Bachelor of Computer Science",
  university: "Mansoura University",
  location: "Mansoura, Egypt",
  period: "2016 – 2020",
};

export const skills = {
  backend: [
    "Node.js",
    "Express.js",
    "NestJS",
    "REST APIs",
    "GraphQL",
    "Socket.io",
    "tRPC",
    "SSR",
    "Webhooks",
    "Scheduled jobs (cron, Vercel Cron)",
    "BullMQ",
  ],
  frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Redux Toolkit",
    "Zustand",
    "React Query (TanStack Query)",
    "tRPC",
    "Framer Motion",
    "Technical SEO",
  ],
  ai: [
    "Google ADK",
    "Vertex AI",
    "RAG",
    "Claude & OpenAI API integration",
    "Claude Agent SDK",
    "AI agents (chat, voice & phone)",
    "Tool calling",
    "LangChain",
    "LangGraph",
    "n8n",
    "Typesense (search)",
  ],
  database: [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Supabase (PostgreSQL)",
    "Firebase",
    "Convex",
    "Prisma",
    "Redis",
  ],
  styling: [
    "Tailwind CSS",
    "Shadcn UI",
    "MUI",
    "Styled Components",
    "Bootstrap",
    "Responsive & pixel-perfect design",
  ],
  toolsAndCloud: [
    "Git",
    "Postman",
    "Agile",
    "CI/CD (GitHub Actions, Vercel)",
    "Docker",
    "Vitest, Jest & Playwright",
    "Stripe & GoCardless integrations",
    "Twilio",
  ],
};

export const experiences = [
  {
    title: "Full Stack Developer",
    company: "Narralabs.ai",
    location: "Riyadh, SA - Remote",
    period: "Jan 2026 - Present",
    responsibilities: [
      "Building NarraOS, a healthcare screening platform, end-to-end using React, Next.js, and TypeScript on the frontend, with Node.js and Convex on the backend.",
      "Use the Claude API to generate patient reports and summarize sessions.",
      "Developed real-time, data-driven features — case management, notifications, and referral/appointment workflows — backed by Convex.",
      "Implemented security and compliance measures aligned with PDPL, including CSP headers, rate limiting, and security audit logging; handled authentication with Better Auth.",
      "Designed and integrated REST APIs and third-party services with attention to performance, security, and data-compliance requirements, using Redis caching.",
      "Built reusable, accessible UI components and a maintainable frontend architecture for a complex clinical workflow product.",
      "Wrote automated UI tests and reviewed other developers' code.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Carpass.ai",
    location: "London - Remote",
    period: "Aug 2025 - Jan 2026",
    responsibilities: [
      "Owned the frontend architecture and UX across all of Carpass's customer-facing websites, converting product requirements into polished, high-performance interfaces with Next.js and TypeScript.",
      "Built and shipped 8 chat and voice AI sales agents and 2 phone-call agents using Google ADK and Vertex AI, with tool calling and a RAG pipeline to manage and ground responses in a knowledgebase.",
      "Integrated Claude and OpenAI as additional LLM providers for the multi-tenant agent platform (a SaaS product).",
      "Used Typesense to build a fast search tool powering the agents' knowledge retrieval.",
      "Integrated Twilio for live voice calling, connecting agents to real customers over the phone for automated sales conversations.",
      "Implemented Stripe and GoCardless for payment processing, handling both card and direct-debit billing flows.",
      "Worked across the stack (Next.js frontend, NestJS backend) to ship these features end-to-end — from data/API layer to UI, with Prisma ORM.",
      "Talked directly with clients in English.",
    ],
  },
  {
    title: "Frontend developer",
    company: "BDAS",
    location: "Mansoura, Egypt",
    period: "Feb 2025 - Sep 2025",
    responsibilities: [
      "Designed a scalable React application structure and component architecture from the ground up.",
      "Integrated React Query for data fetching and Zustand for global state, simplifying setup and improving maintainability.",
      "Built reusable custom hooks (including infinite / \"load on scroll\") reused across multiple components.",
      "Converted complex Figma designs into pixel-perfect, responsive UIs with Tailwind CSS and Shadcn UI, working closely with backend engineers on reliable API data flow.",
    ],
  },
  {
    title: "Front End Developer (Part time)",
    company: "Spree Solutions",
    location: "Cairo, Egypt",
    period: "Jul 2024 - Jun 2025",
    responsibilities: [
      "Translated complex UI/UX wireframes into interactive web pages, focusing on responsive design.",
      "Optimized application speed and scalability, improving user engagement.",
      "Worked closely with stakeholders to align features with business requirements.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Inbots",
    location: "Damietta, Egypt",
    period: "Nov 2023 - Feb 2025",
    responsibilities: [
      "Maintained and extended a legacy codebase, shipping new features and bug fixes without disrupting production.",
      "Built an SEO-optimized, high-performance landing page with Next.js and a real-time analytics dashboard with React.js and TypeScript.",
      "Implemented backend features in Node.js and Express — REST endpoints and data processing logic — to support new frontend functionality.",
      "Built map features with Google Maps and Leaflet.",
      "Created reusable UI components for visual consistency and faster delivery.",
    ],
  },
  {
    title: "Web service developer",
    company: "Upwork",
    location: "Freelance",
    period: "Jan 2023",
    responsibilities: [
      "Delivered high-quality web services for clients, focusing on responsive design and optimized performance.",
    ],
  },
];

export const statistics = [
  { value: "3+", label: "Years Experience" },
  { value: "15+", label: "Projects Completed" },
  { value: "6", label: "Companies Worked" },
  { value: "30+", label: "Technologies" },
];

export default {
  personalInfo,
  opening,
  profile,
  achievements,
  education,
  skills,
  experiences,
  statistics,
};
