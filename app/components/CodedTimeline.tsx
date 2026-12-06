"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { CONTENT } from "../../content/content";

gsap.registerPlugin(ScrollTrigger);

function parseStartYear(period: string): number {
  const match = period.match(/(20\d{2})/);
  return match ? Number(match[1]) : 9999;
}

const CODED_ENTRIES = (() => {
  let expCount = 0;
  let eduCount = 0;
  const sorted = [...CONTENT.timeline].sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "experience" ? -1 : 1;
    return parseStartYear(a.period) - parseStartYear(b.period);
  });
  return sorted.map((entry) => {
    const autoCode =
      entry.kind === "experience"
        ? `[E-${String(++expCount).padStart(2, "0")}]`
        : `[ED-${String(++eduCount).padStart(2, "0")}]`;
    return { ...entry, displayCode: entry.code ?? autoCode };
  });
})();

export default function CodedTimeline() {
  const containerRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndices, setActiveIndices] = useState<number[]>([]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setActiveIndices(CODED_ENTRIES.map((_, i) => i));
      return;
    }
    if (!containerRef.current || !spineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 68%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>("[data-timeline-card]");
      gsap.from(cards, {
        opacity: 0,
        x: -12,
        y: 16,
        duration: 0.55,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      });

      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 78%",
          onEnter: () =>
            setActiveIndices((prev) => (prev.includes(index) ? prev : [...prev, index])),
          onEnterBack: () =>
            setActiveIndices((prev) => (prev.includes(index) ? prev : [...prev, index])),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="timeline"
      ref={containerRef}
      aria-labelledby="timeline-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="border-b border-dashed border-[var(--border-subtle)] pb-6">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            <span className="text-[var(--accent-primary)]">04 /</span> Timeline
          </p>
          <h2
            id="timeline-heading"
            className="mt-2 font-semibold tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: "var(--text-2xl)" }}
          >
            Experience &amp; Education
          </h2>
        </div>

        <div className="relative mt-10 pl-8 sm:pl-12">
          {/* Background static rail aligned from first card top dot */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-3 top-7 w-[2px] bg-[var(--border-subtle)] sm:left-4"
          />
          {/* GSAP ScrollTrigger self-drawing rail */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-6 left-3 top-7 w-[2px] origin-top bg-[var(--accent-primary)] sm:left-4"
          />

          <ol className="space-y-6">
            {CODED_ENTRIES.map((entry, idx) => {
              const isActive = shouldReduceMotion || activeIndices.includes(idx);
              return (
                <li
                  key={`${entry.kind}-${entry.title}-${idx}`}
                  data-timeline-card
                  className="relative rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)] transition-colors"
                >
                  <span
                    aria-hidden="true"
                    data-active={isActive ? "true" : "false"}
                    className={`absolute -left-[26px] top-7 flex size-3.5 items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-[38px] ${
                      isActive
                        ? "scale-110 border-[var(--accent-primary)] bg-[var(--bg-canvas)] shadow-[0_0_12px_rgba(34,211,238,0.55)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-[var(--accent-primary)]" : "bg-transparent"
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--border-subtle)] pb-3">
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      {entry.displayCode}
                    </span>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                      {entry.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
                    {entry.title}{" "}
                    <span className="font-normal text-[var(--text-secondary)]">
                      · {entry.organization}
                    </span>
                  </h3>

                  {entry.bullets.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-6 text-[var(--text-secondary)]">
                      {entry.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {entry.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-dashed border-[var(--border-subtle)] pt-3">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
