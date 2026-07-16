"use client";

import fullstack_resume from "@/data/resume";
import frontend_resume from "@/data/frontend_resume";
import { FadeIn, StaggerContainer, StaggerItem, motion } from "@/components/animations";

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

const contactItems = (position: "fullstack" | "frontend") => {
  const data = position === "fullstack" ? fullstack_resume : frontend_resume;
  const { personalInfo } = data;
  return [
    {
      icon: MailIcon,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: PhoneIcon,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      icon: MapPinIcon,
      label: "Location",
      value: personalInfo.location,
      href: null,
    },
  ];
}

const socialLinks = (position: "fullstack" | "frontend") => {
  const data = position === "fullstack" ? fullstack_resume : frontend_resume;
  const { personalInfo } = data;
  return [
    {
      icon: LinkedInIcon,
      label: "LinkedIn",
      href: personalInfo.linkedin,
    },
    {
      icon: GitHubIcon,
      label: "GitHub",
      href: personalInfo.github,
    },
  ];
}

export default function Contact({ position }: { position?: "fullstack" | "frontend" }) {
  const data = position === "fullstack" ? fullstack_resume : frontend_resume;
  const { personalInfo } = data;
  return (
    <section id="contact" className="py-24 px-6 lg:px-16 bg-white dark:bg-neutral-950">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <FadeIn className="mb-16">
          <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium tracking-wide uppercase mb-3">
            Get in Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
            Contact Me
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-neutral-900 dark:bg-white"
          />
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <FadeIn delay={0.1}>
            <p className="text-neutral-600 dark:text-neutral-300 text-base leading-relaxed mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Feel free to reach out through any of the following channels.
            </p>

            {/* Contact Items */}
            <StaggerContainer staggerDelay={0.1} className="space-y-4 mb-10">
              {contactItems(position ?? "fullstack").map((item, index) => (
                <StaggerItem key={index}>
                  <div className="flex items-center gap-4">
                    <span className="shrink-0 w-12 h-12 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
                    </span>
                    <div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-neutral-900 dark:text-white font-medium hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-neutral-900 dark:text-white font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Social Links */}
            <div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">Follow me on</p>
              <div className="flex gap-3">
                {socialLinks(position ?? "fullstack").map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-500 transition-all duration-200"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Quick Contact Card */}
          <FadeIn direction="right" delay={0.2}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 bg-neutral-50 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700"
            >
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
                Let's Work Together
              </h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed mb-6">
                Whether you're looking for a full-stack developer to join your team,
                need help with a specific project, or just want to connect, I'd love to hear from you.
              </p>

              <div className="space-y-3">
                <motion.a
                  href={`mailto:${personalInfo.email}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 w-full py-3 px-6 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors duration-200"
                >
                  <MailIcon className="w-5 h-5" />
                  Send an Email
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 w-full py-3 px-6 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white font-medium rounded-lg border border-neutral-200 dark:border-neutral-600 hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors duration-200"
                >
                  <LinkedInIcon className="w-5 h-5" />
                  Connect on LinkedIn
                </motion.a>
              </div>
            </motion.div>
          </FadeIn>
        </div>

        {/* Footer */}
        <FadeIn delay={0.3} className="mt-24 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            © {new Date().getFullYear()} Omar Elsaid. All rights reserved.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
