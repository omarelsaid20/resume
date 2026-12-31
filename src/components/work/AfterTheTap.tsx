"use client";

import { useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { BooksIcon, ServerIcon, SparkIcon } from "@/components/icons";
import type { Project } from "@/data/projects";
import { useLessMotion } from "@/lib/use-less-motion";
import Film from "./Film";
import Phone from "./Phone";

/** What the product does at each moment of the film, in seconds. */
const moments = [
  { from: 0, layer: 0, text: "A reader holds a verse and picks Deepen." },
  { from: 5.2, layer: 1, text: "The server takes the question." },
  { from: 5.9, layer: 2, text: "It looks through more than 10 source books." },
  { from: 6.7, layer: 3, text: "AI writes the explanation." },
  { from: 11, layer: 0, text: "The answer is on the screen." },
];

const layers = [
  {
    label: "Server",
    Icon: ServerIcon,
    drawing: [72, 48, 84, 60, 40, 76, 54, 66].map((width, index) => (
      <span key={index} className="block h-1.5 rounded-full bg-current" style={{ width: `${width}%` }} />
    )),
  },
  {
    label: "Books",
    Icon: BooksIcon,
    drawing: [90, 76, 96, 70, 88, 80].map((width, index) => (
      <span key={index} className="block h-4 rounded-sm border border-current" style={{ width: `${width}%` }} />
    )),
  },
  {
    label: "AI",
    Icon: SparkIcon,
    drawing: [96, 88, 92, 70, 0, 94, 84, 50].map((width, index) => (
      <span key={index} className="block h-1.5 rounded-full bg-current" style={{ width: `${width}%` }} />
    )),
  },
];

function Layer({ depth, on, children }: { depth: number; on: boolean; children: ReactNode }) {
  return (
    <div
      style={{ "--depth": depth, "--lift": on && depth > 0 ? "-1.75rem" : "0rem" } as CSSProperties}
      className="absolute inset-y-0 left-0 w-[15.5rem] transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] transform-3d transform-[translate3d(calc(var(--depth)*var(--shift)),var(--lift),calc(var(--depth)*var(--gap)*-1))]"
    >
      {children}
    </div>
  );
}

/** Turning Page taken apart: the film on the phone, and the parts behind it that answer. */
export default function AfterTheTap({ project }: { project: Project }) {
  const lessMotion = useLessMotion();
  const [seconds, setSeconds] = useState(0);
  const moment = moments.findLast(({ from }) => seconds >= from) ?? moments[0];
  const turn = useSpring(-28, { stiffness: 90, damping: 18 });
  const tilt = useSpring(5, { stiffness: 90, damping: 18 });

  function follow(event: PointerEvent<HTMLElement>) {
    if (lessMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    turn.set(-28 + ((event.clientX - box.left) / box.width - 0.5) * 16);
    tilt.set(5 - ((event.clientY - box.top) / box.height - 0.5) * 10);
  }

  return (
    <figure
      onPointerMove={follow}
      onPointerLeave={() => {
        turn.set(-28);
        tilt.set(5);
      }}
      className="relative mx-auto w-[20.5rem] sm:w-[34rem] [--shift:0.9rem] [--gap:3rem] sm:[--shift:4.2rem] sm:[--gap:6.5rem]"
    >
      <div className="relative h-[31.5rem] perspective-[1700px]">
        <motion.div style={{ rotateY: turn, rotateX: tilt }} className="absolute inset-0 transform-3d">
          {layers.map(({ label, Icon, drawing }, index) => {
            const depth = index + 1;
            const on = moment.layer === depth;
            return (
              <Layer key={label} depth={depth} on={on}>
                <div
                  className={`flex h-full flex-col items-end rounded-[2.4rem] border p-4 sm:p-5 transition-colors duration-500 ${
                    on
                      ? "border-accent bg-[color-mix(in_srgb,var(--accent)_16%,var(--panel))] text-accent"
                      : "border-line bg-panel text-quiet"
                  }`}
                >
                  <Icon className="size-6" />
                  <p className="mt-3 hidden font-display text-xl font-semibold sm:block">{label}</p>
                  <div aria-hidden="true" className="mt-auto hidden w-20 space-y-2.5 opacity-60 sm:block">
                    {drawing}
                  </div>
                </div>
              </Layer>
            );
          }).reverse()}
          <Layer depth={0} on={moment.layer === 0}>
            <Phone className="h-full">
              <Film film={project.film} onTime={setSeconds} />
            </Phone>
          </Layer>
        </motion.div>
      </div>

      <figcaption className="mt-7 pe-16 min-h-14">
        <span className="block text-sm text-quiet">{project.name}, a reading site I built</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={moment.from}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="block font-semibold"
          >
            {moment.text}
          </motion.span>
        </AnimatePresence>
      </figcaption>
    </figure>
  );
}
