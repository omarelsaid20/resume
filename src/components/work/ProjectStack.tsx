"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { OutIcon } from "@/components/icons";
import { primaryButton, quietButton } from "@/components/ui";
import { projects, type Project } from "@/data/projects";
import Film from "./Film";
import Phone from "./Phone";

const tint: Record<Project["glow"], string> = {
  violet: "#6d4ae0",
  sky: "#2f7fe0",
  green: "#178a62",
};

function ProjectFilm({ film }: { film: Project["film"] }) {
  if (film.shape === "phone") {
    return (
      <Phone className="mx-auto mt-10 -mb-24 w-64 sm:w-72 lg:mt-12">
        <Film film={film} />
      </Phone>
    );
  }
  return (
    <div className="my-10 mx-5 overflow-hidden rounded-xl border border-white/20 shadow-2xl shadow-black/40 lg:my-0 lg:me-0 lg:ms-10 lg:w-[125%]">
      <Film film={film} />
    </div>
  );
}

function ProjectCard({
  project,
  index,
  progress,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
}) {
  const { name, status, title, text, stack, film, glow, site, code } = project;
  // Each card shrinks a little while the next ones slide over it.
  const scale = useTransform(progress, [index / projects.length, 1], [1, 1 - (projects.length - 1 - index) * 0.05]);

  return (
    <motion.article
      id={project.id}
      data-glow={glow}
      style={{ "--scale": scale, "--tint": tint[glow], "--top": `${5.5 + index * 1.25}rem` } as unknown as CSSProperties}
      className="grid overflow-hidden rounded-3xl border border-line bg-[linear-gradient(120deg,color-mix(in_srgb,var(--tint)_14%,var(--panel)),color-mix(in_srgb,var(--tint)_38%,var(--panel)))] lg:grid-cols-2 lg:h-[36rem] stack:sticky stack:top-(--top) stack:origin-top stack:[scale:var(--scale)]"
    >
      <div className="flex flex-col p-7 sm:p-10 lg:p-12">
        <p className="text-quiet">
          <strong className="font-semibold text-ink">{name}.</strong> {status}.
        </p>
        <h3 className="mt-5 text-[clamp(1.875rem,3.2vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-balance">
          {title}
        </h3>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-quiet">{text}</p>
        <p className="mt-5 text-sm text-quiet">Built with {stack.join(", ")}</p>
        {(site || code) && (
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto">
            {site && (
              <a href={site} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                Try it<span className="sr-only">: {name}</span>
                <OutIcon className="size-4" />
              </a>
            )}
            {code && (
              <a href={code} target="_blank" rel="noopener noreferrer" className={quietButton}>
                See the code<span className="sr-only"> of {name}</span>
                <OutIcon className="size-4" />
              </a>
            )}
          </div>
        )}
      </div>
      <div className="relative overflow-hidden lg:flex lg:flex-col lg:justify-center">
        <ProjectFilm film={film} />
      </div>
    </motion.article>
  );
}

export default function ProjectStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="space-y-6 stack:space-y-24">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} progress={scrollYProgress} />
      ))}
    </div>
  );
}
