import fullstack_resume from "@/data/resume";
import frontend_resume from "@/data/frontend_resume";

export type Position = "fullstack" | "frontend";

/**
 * The two data files share a structure but not their `skills` keys — the
 * fullstack variant has `ai`/`toolsAndCloud`, the frontend one has `cloud`/`tools`.
 * Skills are therefore treated as an open record so both fit one type.
 */
export type Resume = Omit<typeof fullstack_resume, "skills"> & {
  skills: Record<string, string[]>;
};

/**
 * Same selector the section components use (see src/components/sections/Contact.tsx).
 */
export function getResume(position: Position): Resume {
  return position === "fullstack" ? fullstack_resume : frontend_resume;
}

export function getSkillCategories(position: Position): string[] {
  return Object.keys(getResume(position).skills);
}

const categoryLabels: Record<string, string> = {
  backend: "Backend",
  frontend: "Frontend",
  ai: "AI & Agents",
  database: "Databases",
  styling: "Styling & UI",
  toolsAndCloud: "Tools & Cloud",
  cloud: "Cloud",
  tools: "Tools",
};

function labelFor(category: string) {
  return categoryLabels[category] ?? category;
}

/**
 * Flattens the whole resume into Markdown for the system prompt.
 * The full resume is only a few KB, so it is cheaper and far more reliable to
 * send all of it than to build a retrieval layer over it.
 */
export function buildResumeContext(position: Position): string {
  const { personalInfo, profile, achievements, education, skills, experiences, statistics } =
    getResume(position);

  const skillLines = Object.entries(skills).map(
    ([category, items]) => `- ${labelFor(category)}: ${items.join(", ")}`,
  );

  const experienceBlocks = experiences.map((job) =>
    [
      `### ${job.title} — ${job.company}`,
      `${job.location} | ${job.period}`,
      ...job.responsibilities.map((item) => `- ${item}`),
    ].join("\n"),
  );

  return [
    `## Personal`,
    `- Name: ${personalInfo.name}`,
    `- Headline: ${personalInfo.title}`,
    `- Location: ${personalInfo.location}`,
    `- Email: ${personalInfo.email}`,
    `- Phone: ${personalInfo.phone}`,
    `- LinkedIn: ${personalInfo.linkedin}`,
    `- GitHub: ${personalInfo.github}`,
    ``,
    `## Profile`,
    profile,
    ``,
    `## Highlights`,
    ...achievements.map((item) => `- ${item}`),
    ``,
    `## Skills`,
    ...skillLines,
    ``,
    `## Experience`,
    ...experienceBlocks,
    ``,
    `## Education`,
    `${education.degree}, ${education.university} (${education.location}) — ${education.period}`,
    ``,
    `## At a glance`,
    ...statistics.map((stat) => `- ${stat.value} ${stat.label}`),
  ].join("\n");
}
