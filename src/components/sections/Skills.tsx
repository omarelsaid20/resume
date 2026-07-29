"use client";

import fullstack_resume from "@/data/resume";
import frontend_resume from "@/data/frontend_resume";
import { FadeIn, motion } from "@/components/animations";

// Gradient colors for each category
const categoryGradients = [
  "from-blue-500 to-cyan-500",
  "from-purple-500 to-pink-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
  "from-rose-500 to-red-500",
  "from-indigo-500 to-violet-500",
];



export default function Skills({ position }: { position?: "fullstack" | "frontend" }) {
  const data = position === "fullstack" ? fullstack_resume : frontend_resume;

  const { skills } = data;
  const skillCategories = Object.entries(skills).map(([key, value]) => ({
    title: key === "toolsAndCloud" ? "TOOLS & CLOUD" : key.toUpperCase(),
    skills: value,
  }));
  return (
    <section id="skills" className="relative py-24 px-6 lg:px-16 bg-white dark:bg-neutral-950 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gradient orbs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/5 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tl from-cyan-500/10 to-emerald-500/5 rounded-full blur-3xl"
        />

        {/* Floating glass elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-32 left-8 lg:left-16 w-16 h-16 hidden md:block"
        >
          <motion.div
            animate={{ y: [-6, 6, -6], rotate: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur-lg border border-white/40 dark:border-white/10 shadow-lg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute bottom-24 right-12 lg:right-24 w-20 h-14 hidden md:block"
        >
          <motion.div
            animate={{ y: [8, -8, 8], rotate: [0, 3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-lg bg-gradient-to-br from-white/40 to-white/20 dark:from-white/10 dark:to-white/5 backdrop-blur-lg border border-white/50 dark:border-white/10 shadow-lg"
          />
        </motion.div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <FadeIn className="mb-16 text-center">
          <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium tracking-wide uppercase mb-3">
            Technical Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
            Skills & Technologies
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-neutral-900 dark:bg-white mx-auto"
          />
        </FadeIn>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative h-full p-6 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-2xl border border-neutral-200/80 dark:border-neutral-800 hover:shadow-xl hover:shadow-neutral-200/50 dark:hover:shadow-neutral-900/50 transition-all duration-300 overflow-hidden"
              >
                {/* Gradient accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${categoryGradients[index % categoryGradients.length]} opacity-60 group-hover:opacity-100 transition-opacity`} />

                {/* Category number */}
                <span className="absolute top-4 right-4 text-5xl font-bold text-neutral-100 dark:text-neutral-800 select-none pointer-events-none">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Category Title */}
                <div className="mb-5">
                  <h3 className={`inline-block text-lg font-bold bg-gradient-to-r ${categoryGradients[index % categoryGradients.length]} bg-clip-text text-transparent`}>
                    {category.title}
                  </h3>
                </div>

                {/* Skills */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.03, delayChildren: 0.2 } },
                  }}
                  className="flex flex-wrap gap-2"
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8 },
                        visible: { opacity: 1, scale: 1 },
                      }}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 bg-neutral-100/80 dark:bg-neutral-800/80 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg border border-neutral-200/50 dark:border-neutral-700/50 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* All skills summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            <span className="font-semibold text-neutral-900 dark:text-white">
              {Object.values(skills).flat().length}+
            </span>{" "}
            technologies and tools in my stack
          </p>
        </motion.div>
      </div>
    </section>
  );
}
