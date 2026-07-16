"use client";

import fullstack_resume from "@/data/resume";
import frontend_resume from "@/data/frontend_resume";
import { FadeIn, motion } from "@/components/animations";

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

export default function Experience({ position }: { position?: "fullstack" | "frontend" }) {
  const data = position === "fullstack" ? fullstack_resume : frontend_resume;

  const { experiences } = data;
  return (
    <section id="experience" className="relative py-24 px-6 lg:px-16 bg-neutral-50 dark:bg-neutral-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Animated gradient orbs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-bl from-blue-500/10 to-cyan-500/5 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="absolute top-1/3 -left-32 w-80 h-80 bg-gradient-to-tr from-purple-500/10 to-pink-500/5 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.4 }}
          className="absolute -bottom-20 right-1/4 w-72 h-72 bg-gradient-to-tl from-indigo-500/10 to-blue-500/5 rounded-full blur-3xl"
        />

        {/* Floating glass elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute top-20 right-10 lg:right-20 w-20 h-20 hidden md:block"
        >
          <motion.div
            animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur-lg border border-white/40 dark:border-white/10 shadow-lg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-32 left-10 lg:left-16 w-16 h-16 hidden md:block"
        >
          <motion.div
            animate={{ y: [6, -6, 6], rotate: [0, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-lg bg-white/25 dark:bg-white/5 backdrop-blur-lg border border-white/30 dark:border-white/10 shadow-lg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute top-1/2 right-5 lg:right-12 w-12 h-24 hidden lg:block"
        >
          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, 2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-xl bg-gradient-to-b from-white/40 to-white/20 dark:from-white/10 dark:to-white/5 backdrop-blur-lg border border-white/50 dark:border-white/10 shadow-lg"
          />
        </motion.div>

        {/* Subtle dot pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <FadeIn className="mb-16 text-center">
          <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium tracking-wide uppercase mb-3">
            Career Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
            Professional Experience
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-neutral-900 dark:bg-white mx-auto"
          />
        </FadeIn>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="group relative p-6 sm:p-8 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-2xl border border-neutral-200/80 dark:border-neutral-700/80 hover:border-neutral-300 dark:hover:border-neutral-600 hover:shadow-xl hover:shadow-neutral-200/50 dark:hover:shadow-neutral-900/50 transition-all duration-300"
              >
                {/* Accent line */}
                <div className="absolute left-0 top-8 bottom-8 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Left side - Company & Period */}
                  <div className="lg:w-64 shrink-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                        {exp.company}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-500 dark:text-neutral-400">
                      <span className="font-medium">{exp.period}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Right side - Role & Details */}
                  <div className="flex-1 lg:border-l lg:border-neutral-200 lg:dark:border-neutral-700 lg:pl-6">
                    <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
                      {exp.title}
                    </h3>

                    {/* Responsibilities */}
                    <motion.ul
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
                      }}
                      className="space-y-3"
                    >
                      {exp.responsibilities.map((resp, respIndex) => (
                        <motion.li
                          key={respIndex}
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            visible: { opacity: 1, x: 0 },
                          }}
                          className="flex gap-3 text-neutral-600 dark:text-neutral-300"
                        >
                          <ArrowRightIcon className="w-4 h-4 mt-1 shrink-0 text-blue-500 dark:text-blue-400" />
                          <span>{resp}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                </div>

                {/* Index number */}
                <span className="absolute top-4 right-4 sm:top-6 sm:right-6 text-6xl sm:text-7xl font-bold text-neutral-100 dark:text-neutral-800 select-none pointer-events-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
