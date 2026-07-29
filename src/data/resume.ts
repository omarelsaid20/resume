export const personalInfo = {
  name: "Omar Elsaid",
  title: "Full-Stack Developer",
  email: "omar.aboobia@gmail.com",
  phone: "+201012052557",
  linkedin: "https://linkedin.com/in/omar-elsaid",
  github: "https://github.com/omar-elsaid",
  location: "Egypt",
};

export const profile = `Full-stack developer who builds and ships production web applications end to end with Node.js and React.js, with hands-on experience building AI agent-driven products — chat and voice agents, RAG pipelines, Google ADK, and Vertex AI — alongside traditional fullstack development. Strong across the modern JavaScript/TypeScript stack — React.js, Next.js, NestJS, and Express.js — with solid command of REST API design, relational and NoSQL databases (MySQL, MongoDB, Supabase, Convex), and Git-based collaboration. Comfortable owning features from the database and API layer through to responsive, high-performance UIs, and effective working in fast-paced, cross-functional teams.`;

export const achievements = [
  "Building NarraOS, a healthcare screening platform end-to-end with Next.js, Node.js/NestJS, Convex, and Better Auth.",
  "Built and shipped AI sales agents (text chat & voice) using Google ADK, Vertex AI, RAG pipelines, Claude, and OpenAI APIs.",
  "Integrated real-time phone communications with Twilio and automated billing with Stripe & GoCardless.",
  "Designed scalable frontend architectures, reusable component systems, and custom hooks across multiple production products.",
];

export const education = {
  degree: "Faculty of computers and information",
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
  ],
  ai: [
    "Google ADK",
    "Vertex AI",
    "RAG",
    "Claude & OpenAI API integration",
    "AI agent (chat & voice)",
    "Typesense (search)",
  ],
  database: [
    "MySQL",
    "MongoDB",
    "Supabase (PostgreSQL)",
    "Firebase",
    "Convex",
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
    "CI/CD",
    "Stripe & GoCardless integrations",
    "Twilio",
    "Google Cloud Platform (Cloud Run, Cloud Functions)",
  ],
};

export const experiences = [
  {
    title: "Full Stack Developer",
    company: "Naralabs.ai",
    location: "Riyadh, SA - Remote",
    period: "Jan 2026 - Present",
    responsibilities: [
      "Building NarraOS, a healthcare screening platform, end-to-end using React, Next.js, and TypeScript on the frontend and Node.js / NestJS on the backend, with Convex powering the reactive backend.",
      "Developed real-time, data-driven features — case management, notifications, and referral/appointment workflows — backed by Convex.",
      "Implemented security and compliance measures aligned with PDPL, including CSP headers, rate limiting, and security audit logging; handled authentication with Better Auth.",
      "Designed and integrated REST APIs and third-party services with attention to performance, security, and data-compliance requirements.",
      "Built reusable, accessible UI components and a maintainable frontend architecture for a complex clinical workflow product.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Carpass.ai",
    location: "London - Remote",
    period: "Aug 2025 - Jan 2026",
    responsibilities: [
      "Owned the frontend architecture and UX across all of Carpass's customer-facing websites, converting product requirements into polished, high-performance interfaces with Next.js and TypeScript.",
      "Built and shipped AI sales agents — text chat agents and voice agents — using Google ADK and Vertex AI, with a RAG pipeline to manage and ground responses in a knowledgebase.",
      "Integrated Claude and OpenAI as additional LLM providers for the agent platform (a SaaS product).",
      "Used Typesense to build a fast search tool powering the agents' knowledge retrieval.",
      "Integrated Twilio for live voice calling, connecting agents to real customers over the phone for automated sales conversations.",
      "Implemented Stripe and GoCardless for payment processing, handling both card and direct-debit billing flows.",
      "Worked across the stack (Next.js frontend, NestJS backend) to ship these features end-to-end — from data/API layer to UI.",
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
  profile,
  achievements,
  education,
  skills,
  experiences,
  statistics,
};
