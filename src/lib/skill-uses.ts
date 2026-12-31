import { projects } from "@/data/projects";
import type { Resume } from "@/lib/resume-context";

export interface SkillUse {
  where: string;
  how: string;
}

/** "React Query (TanStack Query)" is looked up as "React Query", "Stripe & GoCardless" as both names. */
function namesIn(skill: string): RegExp[] {
  return skill
    .replace(/\(.*?\)/g, "")
    .split(/[&,]/)
    .map((name) => name.trim().replace(/\.js$/i, "").replace(/s$/, ""))
    .filter((name) => name.length > 1)
    .map((name) => new RegExp(`(?<![\\w-])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i"));
}

/** The projects and jobs on this site that mention a skill, with the words that mention it. */
export function findSkillUses(skill: string, experiences: Resume["experiences"]): SkillUse[] {
  const names = namesIn(skill);
  const mentions = (text: string) => names.some((name) => name.test(text));

  return [
    ...projects
      .filter(({ stack }) => stack.some(mentions))
      .map(({ name, text }) => ({ where: name, how: text })),
    ...experiences.flatMap(({ company, responsibilities }) => {
      const how = responsibilities.find(mentions);
      return how ? [{ where: company, how }] : [];
    }),
  ];
}
