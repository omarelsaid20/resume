"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { FadeIn } from "@/components/animations";
import { getResume, type Position } from "@/lib/resume-context";

const SHOWN = 2;

export default function Experience({ position = "fullstack" }: { position?: Position }) {
  const { experiences, education } = getResume(position);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.6", "end 0.6"] });

  const entries = [
    ...experiences.map(({ title, company, location, period, responsibilities }) => ({
      title,
      place: `${company}, ${location}`,
      period,
      points: responsibilities,
    })),
    {
      title: education.degree,
      place: `${education.university}, ${education.location}`,
      period: education.period,
      points: [],
    },
  ];

  return (
    <section id="experience" data-glow="violet" className="py-24 lg:py-32">
      <div className="wrap">
        <FadeIn className="mb-14 lg:mb-20">
          <h2 className="heading">Where I&apos;ve worked</h2>
        </FadeIn>

        <ol ref={listRef} className="relative space-y-16 ps-8 lg:space-y-20 lg:ps-0">
          <li aria-hidden="true" className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-line lg:left-64">
            <motion.div style={{ scaleY: scrollYProgress }} className="h-full origin-top rounded-full bg-accent" />
          </li>
          {entries.map(({ title, place, period, points }) => (
            <li key={`${place}${period}`} className="relative lg:grid lg:grid-cols-[16rem_1fr]">
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.4 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                className="absolute top-3 -left-8 size-3.5 -translate-x-[6px] rounded-full border-2 border-accent bg-ground lg:left-64"
              />
              <p className="mb-2 text-quiet lg:mb-0 lg:pt-1.5">{period}</p>
              <FadeIn className="lg:ps-14">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{title}</h3>
                <p className="mt-1 text-lg text-accent">{place}</p>
                {points.length > 0 && (
                  <ul className="mt-5 max-w-2xl space-y-2.5 leading-relaxed text-quiet">
                    {points.slice(0, SHOWN).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {points.length > SHOWN && (
                  <details className="group mt-3 max-w-2xl">
                    <summary className="inline-flex min-h-11 cursor-pointer list-none items-center font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">Show {points.length - SHOWN} more</span>
                      <span className="hidden group-open:inline">Show less</span>
                    </summary>
                    <ul className="mt-1 space-y-2.5 leading-relaxed text-quiet">
                      {points.slice(SHOWN).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
