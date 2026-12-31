"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeIn } from "@/components/animations";
import { getResume, labelFor, type Position } from "@/lib/resume-context";
import { findSkillUses } from "@/lib/skill-uses";

export default function Skills({ position = "fullstack" }: { position?: Position }) {
  const { skills, experiences } = getResume(position);
  const [chosen, setChosen] = useState("Next.js");

  const uses = useMemo(
    () =>
      Object.fromEntries(
        Object.values(skills)
          .flat()
          .map((skill) => [skill, findSkillUses(skill, experiences)]),
      ),
    [skills, experiences],
  );

  return (
    <section id="skills" data-glow="green" className="py-24 lg:py-32">
      <div className="wrap">
        <FadeIn className="mb-12 lg:mb-16">
          <h2 className="heading">What I work with</h2>
          <p className="mt-5 text-lg text-quiet">Pick an underlined one to see where I used it.</p>
        </FadeIn>

        <div className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
          <div className="space-y-9">
            {Object.entries(skills).map(([category, names]) => (
              <FadeIn key={category} className="sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                <h3 className="mb-2 font-sans text-base font-semibold text-accent sm:mb-0 sm:pt-1.5">
                  {labelFor(category)}
                </h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-1 text-xl">
                  {names.map((name) => (
                    <li key={name}>
                      {uses[name].length > 0 ? (
                        <button
                          type="button"
                          onClick={() => setChosen(name)}
                          aria-pressed={chosen === name}
                          className={`min-h-10 text-start font-medium underline decoration-2 underline-offset-[6px] ${
                            chosen === name
                              ? "text-accent decoration-accent"
                              : "decoration-line hover:decoration-accent"
                          }`}
                        >
                          {name}
                        </button>
                      ) : (
                        <span className="flex min-h-10 items-center text-quiet">{name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>

          {/* On a phone the answer stays in view at the bottom, next to the thumb. */}
          <div
            aria-live="polite"
            className="sticky bottom-4 z-10 max-h-[34svh] self-start overflow-y-auto rounded-3xl border border-line bg-panel p-6 sm:p-7 lg:top-24 lg:bottom-auto lg:max-h-[calc(100svh-8rem)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={chosen}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <p className="font-display text-2xl font-semibold tracking-tight">{chosen}</p>
                <ul className="mt-4 space-y-4">
                  {uses[chosen]?.map(({ where, how }) => (
                    <li key={where}>
                      <p className="font-semibold text-accent">{where}</p>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-quiet">{how}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
