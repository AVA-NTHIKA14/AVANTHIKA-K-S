"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

interface SpotlightCard {
  slug: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accentHex: string;
  glowRgba: string;
  borderRgba: string;
  dotColor: string;
  signalFlow?: string[];
}

const SPOTLIGHT_CARDS: SpotlightCard[] = [
  {
    slug: "lsg-track",
    indexLabel: "01 · SOCIAL SOLUTION",
    title: "LSG TRACK",
    subtitle: "GIS Licence & Ward Analytics Portal",
    description:
      "Designed in Figma, built and deployed after speaking with village officers and the Panangad Panchayat Secretary.",
    tags: ["Figma", "React", "TypeScript"],
    accentHex: "#06b6d4",
    glowRgba: "rgba(34,211,238,0.16)",
    borderRgba: "rgba(0,211,242,0.32)",
    dotColor: "#00d3f2",
  },
  {
    slug: "koode-ai",
    indexLabel: "02 · HEALTHCARE & VOICE AI",
    title: "Koode AI",
    subtitle: "Malayalam Voice-First Companion",
    description:
      "A Hacktoberfest 2026 DEV Challenge entry built with React, FastAPI, Sarvam AI, and Gemma 2 via Ollama.",
    tags: ["React", "FastAPI", "Sarvam AI"],
    accentHex: "#22c55e",
    glowRgba: "rgba(34,197,94,0.16)",
    borderRgba: "rgba(34,197,94,0.32)",
    dotColor: "#22c55e",
  },
  {
    slug: "roadsense",
    indexLabel: "03 · CIVIC & MOBILITY",
    title: "RoadSense",
    subtitle: "Crowd-Sourced Road Hazard Exploration",
    description:
      "A mobile project exploring how accelerometer, gyroscope and GPS readings could support road hazard reporting.",
    tags: ["Flutter", "Sensors", "GPS"],
    accentHex: "#a855f7",
    glowRgba: "rgba(168,85,247,0.16)",
    borderRgba: "rgba(168,85,247,0.32)",
    dotColor: "#a855f7",
  },
  {
    slug: "carering",
    indexLabel: "04 · ASSISTIVE HARDWARE",
    title: "Care-Ring",
    subtitle: "Wearable Assistive Communication",
    description:
      "A working ESP32 prototype built at a hackathon and adapted from the open-source esp32-patient-call project.",
    tags: ["ESP32", "OLED", "Wi-Fi"],
    accentHex: "#f59e0b",
    glowRgba: "rgba(245,158,11,0.16)",
    borderRgba: "rgba(245,158,11,0.32)",
    dotColor: "#f59e0b",
    signalFlow: ["Touch", "ESP32", "OLED + Wi-Fi"],
  },
];

function getRelativeOffset(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function ProjectSpotlightCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCard = SPOTLIGHT_CARDS[activeIndex];

  const step = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + SPOTLIGHT_CARDS.length) % SPOTLIGHT_CARDS.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <section
      aria-label="Featured project architecture spotlight"
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden border-t border-zinc-200 bg-white py-20 transition-colors dark:border-[#18181b] dark:bg-black sm:py-24"
    >
      {/* Ambient radial glow matching active project accent */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: activeCard.glowRgba }}
        transition={{ duration: 0.5 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[min(840px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10">
        {/* Desktop & Tablet 3D Stacked Deck */}
        <div
          className="relative hidden h-[360px] items-center justify-center md:flex"
          style={{ perspective: "1200px" }}
        >
          {SPOTLIGHT_CARDS.map((card, index) => {
            const offset = getRelativeOffset(index, activeIndex, SPOTLIGHT_CARDS.length);
            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isVisible = isCenter || isLeft || isRight;

            const animateState = isCenter
              ? { x: 0, y: 0, scale: 1, rotateX: 0, rotateZ: 0, opacity: 1, zIndex: 30 }
              : isLeft
              ? { x: -185, y: 16, scale: 0.92, rotateX: 10, rotateZ: -16, opacity: 0.92, zIndex: 20 }
              : isRight
              ? { x: 185, y: 16, scale: 0.92, rotateX: 10, rotateZ: 16, opacity: 0.92, zIndex: 20 }
              : { x: 0, y: 30, scale: 0.84, rotateX: 12, rotateZ: 0, opacity: 0, zIndex: 0 };

            return (
              <motion.div
                key={card.slug}
                initial={false}
                animate={animateState}
                whileHover={isCenter ? { y: -4 } : { scale: 0.95 }}
                transition={{ type: "spring", stiffness: 210, damping: 24 }}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) step(1);
                  else if (info.offset.x > 55) step(-1);
                }}
                onClick={() => {
                  if (!isCenter) setActiveIndex(index);
                }}
                style={{
                  boxShadow: isCenter
                    ? `0 0 0 1px ${card.borderRgba}, 0 20px 50px rgba(0,0,0,0.65), 0 0 32px ${card.glowRgba}`
                    : "0 25px 50px -12px rgba(0,0,0,0.45)",
                }}
                className={`absolute flex h-[298px] w-[420px] lg:w-[432px] flex-col justify-between overflow-hidden rounded-[16px] border p-[24px] transition-colors ${
                  isVisible ? "pointer-events-auto" : "pointer-events-none"
                } ${
                  isCenter
                    ? "cursor-grab active:cursor-grabbing border-sky-300/60 bg-white dark:border-white/20 dark:bg-[linear-gradient(145deg,#18181b_0%,#09090b_50%,#000000_100%)]"
                    : "cursor-pointer border-zinc-200 bg-white/95 hover:border-zinc-400 dark:border-white/15 dark:bg-[linear-gradient(145deg,#18181b_0%,#09090b_50%,#000000_100%)]"
                }`}
              >
                <div>
                  <div
                    className="h-[4px] w-full rounded-full"
                    style={{
                      backgroundImage: `linear-gradient(to right, ${card.accentHex}, transparent)`,
                    }}
                  />
                  <div className="flex items-start justify-between pt-4">
                    <div className="min-w-0 pr-3">
                      <p
                        className="font-mono text-[11px] uppercase tracking-[0.55px]"
                        style={{ color: card.accentHex }}
                      >
                        {card.indexLabel}
                      </p>
                      <h3 className="mt-1 font-serif text-[21px] font-extrabold leading-tight text-zinc-950 dark:text-white">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 truncate text-[12px] text-zinc-500 dark:text-[#9f9fa9]">
                        {card.subtitle}
                      </p>
                    </div>
                    <Link
                      href={`/projects/${card.slug}`}
                      aria-label={`Open ${card.title} case study`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-800 backdrop-blur-md transition hover:bg-zinc-200 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                    >
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                  <p className="mt-3 line-clamp-2 text-[13px] leading-[21px] text-zinc-600 dark:text-[#d4d4d8]/90">
                    {card.description}
                  </p>
                </div>

                <div className="border-t border-zinc-200 pt-3 dark:border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[4px] border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-[#d4d4d8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {card.signalFlow && isCenter && (
                      <span className="hidden items-center gap-1 font-mono text-[10px] text-amber-500 dark:text-amber-300 sm:inline-flex">
                        {card.signalFlow.join(" → ")}
                      </span>
                    )}
                  </div>
                  {isCenter ? (
                    <Link
                      href={`/projects/${card.slug}`}
                      className="group mt-3 flex w-full items-center justify-between rounded-full border border-zinc-200 bg-zinc-100 px-4 py-2 text-[12px] font-medium text-zinc-900 backdrop-blur-md transition hover:bg-zinc-200 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="size-1.5 animate-pulse rounded-full"
                          style={{ backgroundColor: card.dotColor }}
                        />
                        Click to inspect architecture
                      </span>
                      <ArrowUpRight
                        size={14}
                        style={{ color: card.dotColor }}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="mt-3 flex w-full cursor-pointer items-center justify-between rounded-full border border-zinc-200 bg-zinc-100 px-4 py-2 text-[12px] font-medium text-zinc-900 backdrop-blur-md transition hover:bg-zinc-200 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-zinc-400 dark:bg-[#71717b]" />
                        Select Card
                      </span>
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Single-Card View with swipe */}
        <div className="md:hidden">
          <motion.div
            key={activeCard.slug}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) step(1);
              else if (info.offset.x > 50) step(-1);
            }}
            style={{
              boxShadow: `0 0 0 1px ${activeCard.borderRgba}, 0 20px 50px rgba(0,0,0,0.45), 0 0 30px ${activeCard.glowRgba}`,
            }}
            className="mx-auto flex w-full max-w-[420px] flex-col justify-between rounded-[16px] border border-zinc-200 bg-white p-5 dark:border-white/20 dark:bg-[linear-gradient(145deg,#18181b_0%,#09090b_50%,#000000_100%)]"
          >
            <div>
              <div
                className="h-[4px] w-full rounded-full"
                style={{
                  backgroundImage: `linear-gradient(to right, ${activeCard.accentHex}, transparent)`,
                }}
              />
              <div className="flex items-start justify-between pt-4">
                <div className="min-w-0 pr-3">
                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.55px]"
                    style={{ color: activeCard.accentHex }}
                  >
                    {activeCard.indexLabel}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-extrabold text-zinc-950 dark:text-white">
                    {activeCard.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-[#9f9fa9]">
                    {activeCard.subtitle}
                  </p>
                </div>
                <Link
                  href={`/projects/${activeCard.slug}`}
                  aria-label={`Open ${activeCard.title} case study`}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-800 dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <ArrowUpRight size={15} />
                </Link>
              </div>
              <p className="mt-3 text-[13px] leading-[21px] text-zinc-600 dark:text-[#d4d4d8]/90">
                {activeCard.description}
              </p>
            </div>

            <div className="mt-5 border-t border-zinc-200 pt-3 dark:border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {activeCard.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-[#d4d4d8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={`/projects/${activeCard.slug}`}
                className="mt-3 flex w-full items-center justify-between rounded-full border border-zinc-200 bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-900 dark:border-white/15 dark:bg-white/10 dark:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="size-1.5 animate-pulse rounded-full"
                    style={{ backgroundColor: activeCard.dotColor }}
                  />
                  Click to inspect architecture
                </span>
                <ArrowUpRight size={14} style={{ color: activeCard.dotColor }} />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Carousel Controls & Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous spotlight project"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition hover:border-zinc-500 hover:text-black dark:border-white/15 dark:text-zinc-400 dark:hover:text-white"
          >
            <ChevronLeft size={15} />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Spotlight project slides">
            {SPOTLIGHT_CARDS.map((card, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={card.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to ${card.title}`}
                  onClick={() => setActiveIndex(index)}
                  style={isActive ? { backgroundColor: card.dotColor } : undefined}
                  className={`h-2 cursor-pointer rounded-full border-0 transition-all ${
                    isActive
                      ? "w-5"
                      : "w-2 bg-zinc-300 hover:bg-zinc-400 dark:bg-white/25 dark:hover:bg-white/45"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next spotlight project"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition hover:border-zinc-500 hover:text-black dark:border-white/15 dark:text-zinc-400 dark:hover:text-white"
          >
            <ChevronRight size={15} />
          </button>

          <Link
            href={`/projects/${activeCard.slug}`}
            aria-label={`Open ${activeCard.title}`}
            className="inline-flex size-7 items-center justify-center rounded-full text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <ExternalLink size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
