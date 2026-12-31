"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from "@/components/icons";
import { useTheme } from "@/components/ThemeProvider";

const items = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

const iconButton =
  "flex items-center justify-center size-11 rounded-full text-quiet hover:text-ink hover:bg-raised";

export default function Header() {
  const onBlogPage = usePathname().startsWith("/blog");
  const { toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const [current, setCurrent] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const active = onBlogPage ? "blog" : current;

  useEffect(() => {
    if (onBlogPage) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setCurrent(entry.target.id);
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onBlogPage]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    addEventListener("keydown", closeOnEscape);
    return () => removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  // On a blog page the sections are one page away.
  const linkTo = (id: string) => (onBlogPage ? (id === "blog" ? "/blog" : `/#${id}`) : `#${id}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ground/75 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center gap-2">
        <Link
          href={onBlogPage ? "/" : "#home"}
          onClick={() => setMenuOpen(false)}
          className="me-auto font-display text-lg font-semibold tracking-tight"
        >
          Omar Elsaid
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex">
            {items.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={linkTo(id)}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative flex items-center h-10 px-3.5 text-[0.9375rem] font-medium ${
                    active === id ? "text-ink" : "text-quiet hover:text-ink"
                  }`}
                >
                  {active === id && (
                    <motion.span
                      layoutId="current-section"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-raised"
                    />
                  )}
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="/resume.pdf"
          download
          className="flex items-center gap-1.5 h-10 ms-2 px-4 rounded-full border border-line text-[0.9375rem] font-semibold hover:border-ink"
        >
          <span className="sr-only">Download my </span>CV
          <DownloadIcon className="size-4" />
        </a>
        <button type="button" onClick={toggleTheme} aria-label="Switch between dark and light" className={iconButton}>
          <SunIcon className="size-5 hidden dark:block" />
          <MoonIcon className="size-5 dark:hidden" />
        </button>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="phone-menu"
          className={`${iconButton} md:hidden -me-2.5`}
        >
          {menuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>
      </div>

      {menuOpen && (
        <nav id="phone-menu" aria-label="Main" className="md:hidden border-t border-line bg-ground">
          <ul className="wrap py-3">
            {items.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={linkTo(id)}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === id ? "true" : undefined}
                  className={`block py-3 font-display text-2xl font-semibold ${
                    active === id ? "text-accent" : "text-ink"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
      />
    </header>
  );
}
