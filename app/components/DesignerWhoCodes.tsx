"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Github } from "lucide-react";
import { CONTENT } from "../../content/content";
import type { ContributionDay, GitHubContributionGraphData } from "../lib/github";
import { MOTION } from "../lib/motion";

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)]",
  1: "bg-emerald-900/50 dark:bg-emerald-950 border border-emerald-700/40",
  2: "bg-emerald-700/70 dark:bg-emerald-800 border border-emerald-600/50",
  3: "bg-emerald-500 dark:bg-emerald-600 border border-emerald-400/60",
  4: "bg-emerald-400 dark:bg-emerald-400 border border-emerald-300",
};

const LEVEL_TEXT: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "No recorded activity",
  1: "Light activity",
  2: "Moderate activity",
  3: "High activity",
  4: "Peak activity",
};

export default function DesignerWhoCodes({
  graphData,
}: {
  graphData: GitHubContributionGraphData;
}) {
  const shouldReduceMotion = useReducedMotion();
  const graphRef = useRef<HTMLDivElement | null>(null);
  const graphInView = useInView(graphRef, { once: true, amount: 0.2 });
  const [hoveredCell, setHoveredCell] = useState<ContributionDay | null>(null);

  return (
    <section
      id="designer-who-codes"
      aria-labelledby="dwc-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: MOTION.duration.reveal, ease: MOTION.easeOut }}
          className="grid gap-10 lg:grid-cols-12 lg:items-start"
        >
          <div className="min-w-0 lg:col-span-5 lg:border-r lg:border-dashed lg:border-[var(--border-subtle)] lg:pr-8">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              <span className="text-[var(--accent-primary)]">03 /</span> Practice
            </p>
            <h2
              id="dwc-heading"
              className="mt-2 font-semibold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: "var(--text-2xl)" }}
            >
              {CONTENT.designerWhoCodes.heading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-[var(--text-secondary)]">
              {CONTENT.designerWhoCodes.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div
              data-cursor="subtle"
              className="relative max-w-full overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-sm)] sm:p-6"
            >
              <span aria-hidden="true" className="pointer-events-none absolute left-3 top-2.5 font-mono text-[10px] leading-none text-[var(--border-strong)]">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2.5 font-mono text-[10px] leading-none text-[var(--border-strong)]">+</span>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                    GitHub Contributions · {graphData.weeks.length} weeks
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{graphData.totalLabel}</p>
                </div>
                <a
                  href={CONTENT.designerWhoCodes.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  <Github size={14} aria-hidden="true" />@{graphData.username}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div
                ref={graphRef}
                role="region"
                aria-label={`GitHub contribution graph for ${graphData.username}, ${graphData.weeks.length} weeks`}
                className="overflow-x-auto pb-2"
                onMouseLeave={() => setHoveredCell(null)}
              >
                <div className="grid min-w-[540px] grid-flow-col gap-[2px] lg:min-w-0">
                  {graphData.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[2px]">
                      {week.map((day, dIdx) => {
                        const visible = shouldReduceMotion || graphInView;
                        const delayMs = shouldReduceMotion ? 0 : (wIdx + dIdx) * 10;
                        const isSelected = hoveredCell?.date === day.date;
                        return (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHoveredCell(day)}
                            onFocus={() => setHoveredCell(day)}
                            onBlur={() => setHoveredCell(null)}
                            aria-label={`${day.date}: ${LEVEL_TEXT[day.level]}`}
                            title={`${day.date} · ${LEVEL_TEXT[day.level]}`}
                            style={{
                              transitionDelay: `${delayMs}ms`,
                              opacity: visible ? 1 : 0,
                              transform: visible ? "scale(1)" : "scale(0.65)",
                            }}
                            className={`block size-[9px] rounded-[2px] transition-[opacity,transform,box-shadow] duration-300 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)] ${
                              LEVEL_CLASSES[day.level]
                            } ${isSelected ? "ring-1 ring-[var(--text-primary)]" : ""}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Per-cell interactive tooltip bar & legend */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--text-secondary)]">
                <span aria-live="polite">
                  {hoveredCell
                    ? `${hoveredCell.date} · ${LEVEL_TEXT[hoveredCell.level]}`
                    : `Source: ${graphData.source === "live" ? "Live GitHub" : "Cached snapshot"}`}
                </span>
                <span className="inline-flex items-center gap-1">
                  Less
                  {([0, 1, 2, 3, 4] as const).map((lvl) => (
                    <span
                      key={lvl}
                      className={`inline-block size-2.5 rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
                    />
                  ))}
                  More
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
