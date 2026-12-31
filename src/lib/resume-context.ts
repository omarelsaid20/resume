import fullstack_resume from "@/data/resume";
import frontend_resume from "@/data/frontend_resume";
import { projects } from "@/data/projects";

export type Position = "fullstack" | "frontend";

/**
 * The two data files share a structure but not their `skills` keys — the
 * fullstack variant has `ai`/`toolsAndCloud`, the frontend one has `cloud`/`tools`.
 * Skills are therefore treated as an open record so both fit one type.
 */
export type Resume = Omit<typeof fullstack_resume, "skills"> & {
  skills: Record<string, string[]>;
};

/** The resume that belongs to a page: "/" is fullstack, "/frontend" is frontend. */
export function getResume(position: Position): Resume {
  return position === "fullstack" ? fullstack_resume : frontend_resume;
}

export function getSkillCategories(position: Position): string[] {
  return Object.keys(getResume(position).skills);
}

const categoryLabels: Record<string, string> = {
  backend: "Backend",
  frontend: "Frontend",
  ai: "AI",
  database: "Databases",
  styling: "Styling",
  toolsAndCloud: "Tools and cloud",
  cloud: "Cloud",
  tools: "Tools",
};

export function labelFor(category: string) {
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

  const projectBlocks = projects.map(({ name, status, text, stack, site, code }) =>
    [
      `### ${name}`,
      `${status}.`,
      text,
      `- Built with: ${stack.join(", ")}`,
      ...(site ? [`- Link: ${site}`] : []),
      ...(code ? [`- Code: ${code}`] : []),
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
    `## Own projects`,
    ...projectBlocks,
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
