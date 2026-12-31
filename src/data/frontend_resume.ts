export const personalInfo = {
    name: "Omar Elsaid",
    title: "Frontend Developer",
    email: "omar.aboobia@gmail.com",
    phone: "+201012052557",
    linkedin: "https://linkedin.com/in/omar-elsaid-23612018a",
    github: "https://github.com/omarelsaid20",
    location: "Damietta, Egypt",
};

/** The words at the top of the home page and in the About section. */
export const opening = {
  headline: ["I'm Omar.", "I build the part people touch."],
  intro: "Fast, clear screens in React and Next.js. I'm a frontend developer in Egypt, working remotely.",
  about: "I'm a frontend developer from Egypt. I work remotely, with teams in Riyadh and London. I turn a design into screens that are quick and clear, and lately most of them have AI behind them.",
};

export const profile = `Frontend Developer with experience building production-ready React.js and Next.js applications using TypeScript. Specialized in creating scalable, component-driven user interfaces from pixel-perfect Figma designs while maintaining excellent performance and user experience. Experienced in AI-powered SaaS platforms, real-time applications, and healthcare solutions. Comfortable working across the full stack using Node.js and NestJS when backend development is required. Passionate about clean architecture, reusable components, modern state management, and delivering maintainable software.`;

export const achievements = [
    "Built production-ready AI-powered SaaS platforms using Next.js, React, TypeScript, and Vertex AI.",
    "Designed scalable frontend architectures and reusable component libraries that accelerated development across multiple projects.",
    "Implemented real-time communication features using Twilio, Firebase, and Convex.",
    "Integrated payment systems including Stripe and GoCardless for secure online transactions.",
];

export const education = {
    degree: "Faculty of Computers and Information",
    university: "Mansoura University",
    location: "Mansoura, Egypt",
    period: "2016 - 2020",
};

export const skills = {
    frontend: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Redux Toolkit",
        "Zustand",
        "React Query",
        "tRPC",
        "Framer Motion",
    ],

    styling: [
        "Tailwind CSS",
        "Shadcn UI",
        "MUI",
        "Styled Components",
        "Bootstrap",
        "Responsive Design",
    ],

    backend: [
        "Node.js",
        "Express.js",
        "NestJS",
        "REST APIs",
        "Socket.io",
    ],

    database: [
        "MongoDB",
        "MySQL",
        "Supabase",
        "Firebase",
        "Convex",
        "Typesense",
    ],

    cloud: [
        "Google Cloud Platform",
        "Cloud Run",
        "Cloud Functions",
        "Vertex AI",
        "Twilio",
    ],

    tools: [
        "Git",
        "Postman",
        "Agile",
        "CI/CD",
        "Stripe",
        "GoCardless",
    ],
};

export const experiences = [
    {
        title: "Full Stack Developer",
        company: "Naralabs.ai",
        location: "Riyadh, Saudi Arabia - Remote",
        period: "Jan 2026 - Present",
        responsibilities: [
            "Built the frontend for NarraOS, a healthcare screening platform using Next.js and Convex.",
            "Developed reactive, real-time interfaces for patient and clinician workflows.",
            "Implemented SMART on FHIR authentication and healthcare data integration.",
            "Integrated WhatsApp Business API for automated patient communication.",
            "Contributed to compliance-focused features including tamper-evident audit logging under PDPL requirements.",
        ],
    },
    {
        title: "Full Stack Developer",
        company: "Carpass.ai",
        location: "London - Remote",
        period: "Aug 2025 - Jan 2026",
        responsibilities: [
            "Built the frontend for an AI-agent platform using Next.js and TypeScript.",
            "Integrated Vertex AI workflows into the product experience.",
            "Implemented SMS, WhatsApp, and voice communication using Twilio.",
            "Developed high-performance search features using Typesense.",
            "Worked with Firebase Authentication, Firestore, Storage, Cloud Run, and Cloud Functions on GCP.",
        ],
    },
    {
        title: "Frontend Developer",
        company: "BDAS",
        location: "Mansoura, Egypt",
        period: "Feb 2025 - Sep 2025",
        responsibilities: [
            "Designed the project folder structure and frontend architecture for a scalable React application.",
            "Integrated React Query and Zustand for efficient state and server data management.",
            "Created reusable custom hooks for infinite scrolling.",
            "Converted complex Figma designs into pixel-perfect responsive interfaces using Tailwind CSS and Shadcn UI.",
        ],
    },
    {
        title: "Frontend Developer",
        company: "Inbots",
        location: "Damietta, Egypt",
        period: "Nov 2023 - Feb 2025",
        responsibilities: [
            "Built a high-performance Next.js landing page optimized for SEO.",
            "Developed dashboards with React.js and TypeScript.",
            "Created reusable UI component libraries.",
            "Maintained legacy applications while delivering new features and bug fixes.",
            "Implemented minor backend features using Node.js and Express.",
        ],
    },
    {
        title: "Frontend Developer (Part Time)",
        company: "Spree Solutions",
        location: "Cairo, Egypt",
        period: "Jul 2024 - Jun 2025",
        responsibilities: [
            "Translated Figma wireframes into responsive web applications.",
            "Optimized application performance and scalability.",
            "Collaborated with stakeholders to deliver business requirements.",
        ],
    },
    {
        title: "Web Service Developer",
        company: "Upwork",
        location: "Freelance",
        period: "Jan 2023",
        responsibilities: [
            "Delivered responsive web applications and custom web services for international clients.",
        ],
    },
];

export const statistics = [
    {
        value: "3+",
        label: "Years Experience",
    },
    {
        value: "20+",
        label: "Projects Delivered",
    },
    {
        value: "6",
        label: "Companies Worked",
    },
    {
        value: "30+",
        label: "Technologies",
    },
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
