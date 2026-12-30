"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Figure from "./Figure";
import { useSteps } from "./useSteps";

const CASES = 20;
const TARGET = 18;

// Scores and quotes from the project's score log and saved runs (evals/).
const versions = [
  {
    name: "v0",
    score: 3,
    model: "Claude Opus 5",
    change: "One line: “Summarise this ticket for the next person.”",
    quote: "An automated reply was sent",
    problem: "Nobody had sent it. It was only a draft.",
  },
  {
    name: "v1",
    score: 16,
    model: "Claude Sonnet 4.5",
    change: "Real rules, a fixed shape for the answer, and the customer's text kept apart as data.",
    quote: "arrived damaged",
    problem: "That is what the customer says. The note states it as a fact.",
  },
  {
    name: "v2",
    score: 18,
    model: "Claude Sonnet 4.5",
    change: "v1 plus two worked examples.",
    quote: "Customer wrote seven times",
    problem: "It was five times.",
  },
  {
    name: "v3",
    score: 16,
    model: "Claude Sonnet 4.5",
    change: "v2 plus the shop's policy and more background, chosen by code.",
    quote: "waits on a support colleague's approval",
    problem: "The policy says a team lead must approve it.",
  },
];

const percent = (score: number) => `${(score / CASES) * 100}%`;

export default function PromptScores() {
  const { ref, step, canReplay, replay } = useSteps<HTMLElement>(versions.length, 900);
  const [picked, setPicked] = useState<number>();

  // Until the reader picks a version, follow the animation.
  const active = picked ?? Math.max(step - 1, 0);
  const current = versions[active];

  return (
    <Figure
      ref={ref}
      title={`Notes with every fact right, out of ${CASES}`}
      caption="Pick a version to see what changed and one mistake it still made. v0 ran on a different model from the others."
      onReplay={
        canReplay
          ? () => {
              setPicked(undefined);
              replay();
            }
          : undefined
      }
    >
      <div className="relative">
        {/* The target line shares the bars' scale: left of it the label column, right of it room for the number. */}
        <div aria-hidden className="absolute inset-y-0 left-12 right-10 pointer-events-none z-10">
          <div
            className="absolute inset-y-0 border-l-[1.5px] border-dashed border-neutral-500 dark:border-neutral-400"
            style={{ left: percent(TARGET) }}
          >
            <span className="absolute top-0 right-2 whitespace-nowrap text-sm text-neutral-600 dark:text-neutral-400">
              Target: {TARGET}
            </span>
          </div>
        </div>

        <div className="pt-8 space-y-1">
          {versions.map((version, index) => {
            const shown = step > index;
            return (
              <button
                key={version.name}
                type="button"
                aria-pressed={index === active}
                aria-label={`${version.name}: ${version.score} of ${CASES}`}
                onClick={() => setPicked(index)}
                className="group flex items-center w-full h-11 rounded-lg text-left hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60"
              >
                <span
                  className={`w-12 shrink-0 pl-2 text-sm ${
                    index === active
                      ? "font-semibold text-neutral-900 dark:text-white"
                      : "text-neutral-600 dark:text-neutral-400"
                  }`}
                >
                  {version.name}
                </span>
                <span className="flex-1 h-5">
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: shown ? percent(version.score) : 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className={`block h-full rounded-r transition-colors duration-200 ${
                      index === active
                        ? "bg-blue-600 dark:bg-blue-500"
                        : "bg-neutral-400 dark:bg-neutral-600"
                    }`}
                  />
                </span>
                <span
                  className={`w-10 shrink-0 pr-2 text-right text-sm font-semibold text-neutral-900 dark:text-white transition-opacity duration-300 ${
                    shown ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {version.score}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2 sm:min-h-32 text-sm leading-relaxed">
        <div>
          <dt className="font-semibold text-neutral-900 dark:text-white">
            The prompt in {current.name}
          </dt>
          <dd className="mt-1 text-neutral-700 dark:text-neutral-300">{current.change}</dd>
          <dd className="mt-1 text-neutral-500 dark:text-neutral-400">Model: {current.model}</dd>
        </div>
        <div>
          <dt className="font-semibold text-neutral-900 dark:text-white">A mistake it made</dt>
          <dd className="mt-1 text-neutral-700 dark:text-neutral-300">
            “{current.quote}”
            <br />
            {current.problem}
          </dd>
        </div>
      </dl>
    </Figure>
  );
}
