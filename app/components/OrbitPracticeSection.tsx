"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, PenTool, Sparkles, Users } from "lucide-react";

interface OrbitNode {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  href: string;
  accent: string;
  glow: string;
  positionClass: string;
  Icon: typeof Code2;
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: "projects",
    label: "Projects",
    eyebrow: "01 / SOFTWARE & FULL-STACK",
    title: "From interface to implementation",
    description:
      "Building practical web and mobile tools with React, TypeScript, FastAPI, Firebase, and Flutter—shaped by field conversations.",
    highlights: ["LSG Track GIS Portal", "Koode AI Voice Companion", "RoadSense Mobile"],
    ctaLabel: "Explore all projects",
    href: "#projects",
    accent: "#22d3ee",
    glow: "rgba(34,211,238,0.28)",
    positionClass: "left-[6%] top-[14%] sm:left-[12%] sm:top-[14%]",
    Icon: Code2,
  },
  {
    id: "design",
    label: "Design",
    eyebrow: "02 / UI/UX & PRODUCT DESIGN",
    title: "From people to interfaces",
    description:
      "Translating messy real-world workflows—like village licensing records and voice-first accessibility—into calm, legible interfaces in Figma.",
    highlights: ["Figma Prototyping", "Accessible Flows", "Design Systems"],
    ctaLabel: "Open design portfolio",
    href: "#design-work",
    accent: "#a855f7",
    glow: "rgba(168,85,247,0.28)",
    positionClass: "right-[6%] top-[14%] sm:right-[12%] sm:top-[14%]",
    Icon: PenTool,
  },
  {
    id: "experience",
    label: "Experience",
    eyebrow: "03 / COMMUNITY & LEADERSHIP",
    title: "Built with communities",
    description:
      "Leading district initiatives, supporting 70+ campus chapters, and driving media storytelling across MuLearn Foundation.",
    highlights: ["District Lead", "Campus Management (70+)", "Media Lead"],
    ctaLabel: "View experience timeline",
    href: "#experience",
    accent: "#facc15",
    glow: "rgba(250,204,21,0.26)",
    positionClass: "left-[6%] bottom-[14%] sm:left-[12%] sm:bottom-[14%]",
    Icon: Users,
  },
  {
    id: "ece",
    label: "ECE",
    eyebrow: "04 / HARDWARE & EMBEDDED",
    title: "From signal to physical systems",
    description:
      "Bridging sensors, ESP32 microcontrollers, OLED feedback, and Wi-Fi alerts for assistive devices and real-time physical prototypes.",
    highlights: ["Care-Ring ESP32", "Adaptive Wiper PWM", "Sensor Fusion"],
    ctaLabel: "Inspect Care-Ring prototype",
    href: "/projects/carering",
    accent: "#34d399",
    glow: "rgba(52,211,153,0.26)",
    positionClass: "right-[6%] bottom-[14%] sm:right-[12%] sm:bottom-[14%]",
    Icon: Cpu,
  },
];

export default function OrbitPracticeSection() {
  const [activeId, setActiveId] = useState<string>("projects");
  const activeNode = ORBIT_NODES.find((node) => node.id === activeId) ?? ORBIT_NODES[0];

  return (
    <section
      aria-labelledby="orbit-practice-heading"
      className="relative overflow-hidden border-t border-zinc-200 bg-white py-20 transition-colors dark:border-[#18181b] dark:bg-black sm:py-24"
    >
      {/* Subtle cosmic nebula backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[min(780px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[90px] dark:bg-[radial-gradient(circle,rgba(139,92,246,0.14)_0%,rgba(6,182,212,0.08)_50%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Practice constellation
            </p>
            <h2
              id="orbit-practice-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
            >
              One practice. Four connected orbits.
            </h2>
          </div>
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            <Sparkles size={13} className="text-violet-500 dark:text-violet-400" aria-hidden="true" />
            Select an orbit node to inspect
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Orbital Constellation Visual (inspired by Figma 6:15 Orbit artwork) */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto h-[320px] w-full max-w-[640px] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50/90 shadow-inner dark:border-[#27272a] dark:bg-[#06060b] sm:h-[360px]">
              {/* Starfield dots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-70"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(148,163,184,0.45) 1px, transparent 1px), radial-gradient(rgba(167,139,250,0.45) 1px, transparent 1px)",
                  backgroundSize: "48px 48px, 76px 76px",
                  backgroundPosition: "0 0, 24px 32px",
                }}
              />

              {/* Orbital SVG Rings + Traveling Light Pulses */}
              <svg
                viewBox="0 0 640 360"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="orbitCenterGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={activeNode.accent} stopOpacity="0.32" />
                    <stop offset="100%" stopColor={activeNode.accent} stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="320" cy="180" r="120" fill="url(#orbitCenterGlow)" />

                {/* Diagonal intersecting orbital paths */}
                <g transform="rotate(-18 320 180)">
                  <ellipse
                    cx="320"
                    cy="180"
                    rx="235"
                    ry="84"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="6 8"
                    className="text-zinc-300 dark:text-violet-400/30"
                    strokeWidth="1.5"
                  />
                  <motion.circle
                    r="3.5"
                    fill="#a855f7"
                    initial={{ cx: 85, cy: 180 }}
                    animate={{
                      cx: [85, 320, 555, 320, 85],
                      cy: [180, 96, 180, 264, 180],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                </g>

                <g transform="rotate(18 320 180)">
                  <ellipse
                    cx="320"
                    cy="180"
                    rx="235"
                    ry="84"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="6 8"
                    className="text-zinc-300 dark:text-cyan-400/30"
                    strokeWidth="1.5"
                  />
                  <motion.circle
                    r="3.5"
                    fill="#22d3ee"
                    initial={{ cx: 555, cy: 180 }}
                    animate={{
                      cx: [555, 320, 85, 320, 555],
                      cy: [180, 264, 180, 96, 180],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  />
                </g>
              </svg>

              {/* Central Core */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  style={{ boxShadow: `0 0 36px ${activeNode.glow}` }}
                  className="flex size-24 flex-col items-center justify-center rounded-full border border-zinc-300 bg-white/95 text-center shadow-lg backdrop-blur-md dark:border-white/20 dark:bg-zinc-950/90 sm:size-28"
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    AKS
                  </span>
                  <span className="mt-0.5 text-xs font-semibold text-zinc-950 dark:text-white">
                    Core Lens
                  </span>
                  <span
                    className="mt-1 size-1.5 rounded-full"
                    style={{ backgroundColor: activeNode.accent }}
                  />
                </motion.div>
              </div>

              {/* 4 Orbiting Interactive Nodes */}
              {ORBIT_NODES.map((node, index) => {
                const Icon = node.Icon;
                const isSelected = node.id === activeId;
                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    onMouseEnter={() => setActiveId(node.id)}
                    aria-pressed={isSelected}
                    animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
                    transition={{
                      duration: 4 + index * 0.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={
                      isSelected
                        ? {
                            borderColor: node.accent,
                            boxShadow: `0 0 24px ${node.glow}`,
                          }
                        : undefined
                    }
                    className={`absolute z-20 flex cursor-pointer items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 backdrop-blur-md transition-all ${node.positionClass} ${
                      isSelected
                        ? "bg-white text-zinc-950 dark:bg-zinc-900/95 dark:text-white scale-105"
                        : "border-zinc-200 bg-white/85 text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/85 dark:text-zinc-300 dark:hover:border-zinc-600"
                    }`}
                  >
                    <span
                      className="flex size-8 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-white/5"
                      style={isSelected ? { color: node.accent } : undefined}
                    >
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tracking-tight sm:text-sm">
                      {node.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Live Inspector Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm dark:border-[#27272a] dark:bg-[#09090b] sm:p-7"
              >
                <p
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: activeNode.accent }}
                >
                  {activeNode.eyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {activeNode.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {activeNode.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {activeNode.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                  <Link
                    href={activeNode.href}
                    className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                  >
                    {activeNode.ctaLabel}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
