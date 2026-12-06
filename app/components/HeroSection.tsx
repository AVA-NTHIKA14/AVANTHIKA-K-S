"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import BuilderBadge from "./BuilderBadge";
import ThemeSwitch from "./ThemeSwitch";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { ROLE_FOCUSES } from "../data/roleFocus";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const SOCIAL_LINKS = [
  { href: "https://github.com/AVA-NTHIKA14", alt: "GitHub" },
  { href: "https://linkedin.com/in/avanthika-ks", alt: "LinkedIn" },
  { href: "https://app.mulearn.org/profile/avanthikaks@mulearn", alt: "MuLearn" },
];

const DISCIPLINE_PILLARS = [
  {
    index: "01",
    label: "Product Design",
    detail: "UI/UX · Figma · Human-centered systems",
    href: "/?focus=design#projects",
  },
  {
    index: "02",
    label: "Software",
    detail: "Frontend · APIs · Full-stack projects",
    href: "/?focus=software#projects",
  },
  {
    index: "03",
    label: "Electronics",
    detail: "Embedded systems · ESP32 · Prototypes",
    href: "/?focus=electronics#projects",
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] bg-white dark:bg-black overflow-hidden flex flex-col justify-between pt-28 pb-12 transition-colors duration-300"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Subtle cosmic orbital rings inspired by Figma Orbit Artwork */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute right-[-140px] top-[6%] hidden size-[580px] rounded-full border border-dashed border-sky-400/15 dark:border-cyan-400/10 lg:block"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          className="absolute right-[-60px] top-[14%] hidden size-[420px] rounded-full border border-indigo-400/15 dark:border-violet-400/10 lg:block"
        />
      </div>

      <div className="relative z-10 px-6 sm:px-12 md:px-24 max-w-[1440px] mx-auto w-full grid lg:grid-cols-12 gap-12 items-center my-auto">
        {/* Left Content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          {/* Personal introduction */}
          <motion.div variants={item} className="mb-6 flex items-center">
            <span className="inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/70 backdrop-blur-sm px-4 py-1.5 rounded-full font-semibold">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              AVANTHIKA K S <span aria-hidden="true">&middot;</span> ECE STUDENT, KERALA
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="max-w-[760px] font-semibold text-black dark:text-white leading-[1.06] mb-5 tracking-tight"
            style={{ fontSize: "clamp(38px, 5vw, 62px)" }}
          >
            {PORTFOLIO_DATA.headline}
          </motion.h1>

          {/* Specific context from recent projects */}
          <motion.p
            variants={item}
            className="text-zinc-600 dark:text-zinc-400 font-normal text-base sm:text-lg max-w-[620px] mb-10 leading-relaxed"
          >
            {PORTFOLIO_DATA.subHeadline}
          </motion.p>

          <motion.p variants={item} className="-mt-5 mb-8 text-sm text-zinc-500 dark:text-zinc-400">
            A closer look at{" "}
            <a
              className="font-medium text-zinc-800 underline decoration-amber-600/50 underline-offset-4 transition hover:text-cyan-600 hover:decoration-current dark:text-zinc-200 dark:hover:text-cyan-300"
              href="/projects/lsg-track"
            >
              LSG Track
            </a>
            <span aria-hidden="true"> or </span>
            <a
              className="font-medium text-zinc-800 underline decoration-amber-600/50 underline-offset-4 transition hover:text-amber-600 hover:decoration-current dark:text-zinc-200 dark:hover:text-amber-300"
              href="/projects/carering"
            >
              Care-Ring
            </a>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap gap-4 sm:gap-5 mb-10">
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="group bg-black dark:bg-white text-white dark:text-black hover:bg-zinc-900 dark:hover:bg-zinc-100 font-bold text-xs tracking-wider uppercase px-7 py-4 rounded-full cursor-pointer border-none flex items-center gap-2 shadow-sm transition-shadow hover:shadow-lg dark:hover:shadow-[0_0_24px_rgba(255,255,255,0.2)]"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Projects{" "}
              <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>

            <motion.a
              href="/resume"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white dark:bg-black/80 hover:bg-zinc-50 dark:hover:bg-zinc-900/70 text-black dark:text-white font-bold text-xs tracking-wider uppercase px-7 py-4 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 shadow-sm flex items-center gap-2 cursor-pointer transition-colors"
            >
              <FileText size={14} /> View Resume
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mb-8">
            <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">Browse my work by</p>
            <nav aria-label="Explore projects by role" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {Object.entries(ROLE_FOCUSES).map(([focus, option], index) => (
                <span key={focus} className="inline-flex items-center gap-4">
                  {index > 0 && <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">/</span>}
                  <a
                    href={`/?focus=${focus}#projects`}
                    className="group inline-flex min-h-9 items-center gap-1 font-medium text-zinc-800 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-amber-700 dark:text-zinc-200 dark:hover:decoration-amber-400"
                  >
                    {option.label}
                    <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                  </a>
                </span>
              ))}
            </nav>
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex flex-wrap gap-3 items-center">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-10 items-center justify-center rounded-full border border-zinc-200 px-3.5 text-sm font-medium text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-zinc-400 hover:text-black dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
                title={link.alt}
                aria-label={link.alt}
              >
                {link.alt}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Builder Badge & Theme Switch */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <BuilderBadge />
          <div className="mt-6 flex w-full justify-center lg:mt-8 lg:justify-end">
            <ThemeSwitch />
          </div>
        </div>
      </div>

      {/* Discipline strip inspired by SIGNAL / STRUCTURE sketch */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.35 }}
        className="relative z-10 mx-auto mt-12 w-full max-w-[1440px] px-6 sm:px-12 md:px-24"
      >
        <div className="grid gap-4 border-t border-zinc-200/80 pt-6 dark:border-zinc-900 sm:grid-cols-3">
          {DISCIPLINE_PILLARS.map((pillar) => (
            <a
              key={pillar.index}
              href={pillar.href}
              className="group flex items-start justify-between rounded-xl border border-transparent px-3 py-2 transition-colors hover:border-zinc-200 hover:bg-white/60 dark:hover:border-zinc-800 dark:hover:bg-zinc-950/80"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  {pillar.index} / {pillar.label}
                </p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{pillar.detail}</p>
              </div>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="mt-1 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-900 dark:group-hover:text-white"
              />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
