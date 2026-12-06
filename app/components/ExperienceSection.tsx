"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      className="bg-white dark:bg-black py-20 border-t border-zinc-100 dark:border-[#18181b] flex items-center transition-colors"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-24 w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="flex items-center gap-2 mb-12 text-left"
        >
          <span className="w-6 h-px bg-zinc-400 dark:bg-zinc-650" />
          <span className="text-zinc-550 dark:text-zinc-400 text-xs tracking-[3px] uppercase font-semibold">
            EXPERIENCE
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-black dark:text-white font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight mb-14 text-left leading-tight"
        >
          Experience &amp; community leadership.
        </motion.h2>

        <div className="relative space-y-6 max-w-5xl text-left sm:pl-8">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-3 top-6 bottom-6 w-px bg-gradient-to-b from-zinc-300 via-zinc-300 to-transparent dark:from-zinc-700 dark:via-zinc-800"
          />

          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group relative border border-zinc-200 dark:border-[#27272a] bg-white dark:bg-[#09090b] hover:border-zinc-400 dark:hover:border-zinc-600 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 rounded-[28px] p-6 sm:p-8 flex flex-col justify-between shadow-sm"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="hidden sm:flex absolute -left-[25px] top-9 size-3 rounded-full border-2 border-zinc-400 bg-white group-hover:border-cyan-400 group-hover:scale-125 transition-all dark:border-zinc-600 dark:bg-black"
              />

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-black dark:text-white font-bold text-lg tracking-tight inline-block">
                      {exp.role}
                    </h3>
                    <span className="text-zinc-400 dark:text-zinc-600 font-extrabold text-base mx-2 select-none">
                      ·
                    </span>
                    <span className="text-zinc-600 dark:text-zinc-300 font-semibold text-base tracking-tight">
                      {exp.company}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold font-mono bg-zinc-100 dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] px-3.5 py-1 rounded-full w-fit">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm font-normal leading-relaxed list-disc pl-4 mb-6">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-100 dark:border-[#18181b]">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-zinc-600 dark:text-zinc-400 text-xs font-semibold px-3 py-1 rounded-full border border-zinc-200 dark:border-[#202023] bg-zinc-50/50 dark:bg-zinc-900/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
