"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Compass, Cpu, Github, Layers, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { CONTENT, DOMAIN_LABELS } from "../../content/content";
import { emitMascotCue, MOTION } from "../lib/motion";
import type { CaseStudy, ProjectDomain, ProjectStatus } from "../types";

const DOMAIN_FILTERS: { id: ProjectDomain; label: string }[] = [
  { id: "electronics", label: "Electronics & Embedded Systems" },
  { id: "software", label: "Software Development" },
  { id: "design", label: "UI/UX & Product Design" },
  { id: "research", label: "Research & Experiments" },
];

const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: "Completed",
  prototype: "Prototype",
  "in-progress": "In progress",
  research: "Research",
  archived: "Archived",
};

const PROJECTS = CONTENT.projects.filter((project) => project.visibility === "public");
const TECHNOLOGIES = Array.from(
  new Set(PROJECTS.flatMap((project) => project.technologyStack))
).sort((a, b) => a.localeCompare(b));

const DOMAIN_GRADIENTS: Record<ProjectDomain, string> = {
  design: "from-cyan-500/15 via-sky-500/5 to-transparent",
  software: "from-emerald-500/15 via-teal-500/5 to-transparent",
  electronics: "from-amber-500/15 via-orange-500/5 to-transparent",
  research: "from-violet-500/15 via-indigo-500/5 to-transparent",
};

function formatProjectMeta(project: CaseStudy): string {
  const rawSegments = [
    project.projectType,
    DOMAIN_LABELS[project.primaryDomain],
    project.period ?? STATUS_LABELS[project.status],
  ];
  const deduped: string[] = [];
  for (const segment of rawSegments) {
    const normalized = segment.trim().toLowerCase();
    if (!deduped.some((existing) => existing.trim().toLowerCase() === normalized)) {
      deduped.push(segment);
    }
  }
  return deduped.join(" · ");
}

function DomainPlaceholderIcon({ domain }: { domain: ProjectDomain }) {
  if (domain === "electronics") return <Cpu size={24} aria-hidden="true" />;
  if (domain === "software") return <Sparkles size={24} aria-hidden="true" />;
  if (domain === "design") return <Compass size={24} aria-hidden="true" />;
  return <Layers size={24} aria-hidden="true" />;
}

function WorkCard({ project, index }: { project: CaseStudy; index: number }) {
  const shouldReduceMotion = useReducedMotion();
  const metaLine = formatProjectMeta(project);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || project.videoUrl) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -10, y: ny * -8 });
  };

  const handleEnter = () => {
    setHovered(true);
    emitMascotCue({ type: "point", targetLabel: project.title });
    if (!shouldReduceMotion && project.videoUrl && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    setParallax({ x: 0, y: 0 });
    emitMascotCue({ type: "idle" });
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <motion.article
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.15 : MOTION.duration.reveal,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.07, 0.24),
        ease: MOTION.easeOut,
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]"
    >
      {/* Specimen index tab */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 z-30 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)] backdrop-blur-sm"
      >
        #{String(index + 1).padStart(2, "0")}
      </span>
      {/* Fixed 16:10 Cover Media */}
      <Link
        href={`/work/${project.slug}`}
        onPointerMove={handlePointerMove}
        className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]"
      >
        {project.videoUrl && !shouldReduceMotion && (
          <video
            ref={videoRef}
            src={project.videoUrl}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className={`absolute inset-0 z-20 h-full w-full object-cover transition-opacity duration-300 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {project.screenshots?.[0] ? (
          <div
            className="h-full w-full transition-transform duration-300 ease-out"
            style={
              shouldReduceMotion
                ? undefined
                : {
                    transform: hovered
                      ? `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`
                      : "translate3d(0, 0, 0) scale(1)",
                  }
            }
          >
            <Image
              src={project.screenshots[0].src}
              alt={project.screenshots[0].alt}
              width={1440}
              height={900}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div
            className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${DOMAIN_GRADIENTS[project.primaryDomain]} p-6 text-center transition-transform duration-300 ease-out`}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    transform: hovered
                      ? `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.03)`
                      : "translate3d(0, 0, 0) scale(1)",
                  }
            }
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage:
                  "radial-gradient(currentColor 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />
            <span className="relative z-10 flex size-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-[var(--shadow-sm)] transition-transform duration-300 group-hover:scale-105">
              <DomainPlaceholderIcon domain={project.primaryDomain} />
            </span>
            <p className="relative z-10 mt-3 text-sm font-semibold text-[var(--text-primary)]">
              {project.title}
            </p>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="min-h-[1.25rem] font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
          {metaLine}
        </p>

        <h3 className="mt-2 min-h-[1.75rem] text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          <Link href={`/work/${project.slug}`} className="animated-underline">
            {project.title}
          </Link>
        </h3>

        <p className="mt-1 min-h-[1.5rem] text-sm font-medium text-[var(--text-secondary)]">
          {project.subtitle || "\u00A0"}
        </p>

        <p className="mt-3 min-h-[4.5rem] flex-1 text-sm leading-6 text-[var(--text-muted)]">
          {project.description}
        </p>

        <ul aria-label="Technologies" className="mt-4 flex min-h-[2.25rem] shrink-0 flex-wrap gap-2">
          {project.technologyStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-[var(--border-subtle)] pt-4">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-primary)]"
          >
            Case study <span aria-hidden="true">→</span>
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Github size={15} aria-hidden="true" /> Source <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Live project <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function WorkGrid() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedDomains, setSelectedDomains] = useState<ProjectDomain[]>([]);
  const [status, setStatus] = useState<ProjectStatus | "">("");
  const [technology, setTechnology] = useState("");
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const requestedFocus = new URLSearchParams(window.location.search).get("focus");
    if (requestedFocus && requestedFocus in CONTENT.roleFocuses) {
      const domain = CONTENT.roleFocuses[requestedFocus as keyof typeof CONTENT.roleFocuses].domain;
      setSelectedDomains([domain]);
      setFiltersOpen(true);
    }
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesDomain =
        selectedDomains.length === 0 ||
        selectedDomains.some((d) => project.domains.includes(d));
      const matchesStatus = !status || project.status === status;
      const matchesTech = !technology || project.technologyStack.includes(technology);
      const searchable = [
        project.title,
        project.subtitle,
        project.description,
        ...project.technologyStack,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !q || searchable.includes(q);
      return matchesDomain && matchesStatus && matchesTech && matchesQuery;
    });
  }, [query, selectedDomains, status, technology]);

  const activeFilterCount =
    selectedDomains.length + (status !== "" ? 1 : 0) + (technology !== "" ? 1 : 0) + (query.trim() !== "" ? 1 : 0);
  const hasFilters = activeFilterCount > 0;
  const showSearch = PROJECTS.length > 8;

  const toggleDomain = (domain: ProjectDomain) => {
    setSelectedDomains((prev) =>
      prev.includes(domain) ? prev.filter((d) => d !== domain) : [...prev, domain]
    );
  };

  const clearFilters = () => {
    setSelectedDomains([]);
    setStatus("");
    setTechnology("");
    setQuery("");
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-[var(--border-subtle)] pb-6">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              <span className="text-[var(--accent-primary)]">02 /</span> Work
            </p>
            <h2
              id="work-heading"
              className="mt-2 font-semibold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: "var(--text-2xl)" }}
            >
              Selected projects
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs text-[var(--text-secondary)]" role="status" aria-live="polite">
              {filteredProjects.length} of {PROJECTS.length} projects
            </p>
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="work-filters-panel"
              onClick={() => setFiltersOpen((prev) => !prev)}
              className={`inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition active:scale-95 ${
                filtersOpen || hasFilters
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
            >
              <SlidersHorizontal size={14} className="shrink-0" aria-hidden="true" />
              <span className="shrink-0">Filter</span>
              {hasFilters && (
                <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-canvas)] font-mono text-[10px] leading-none text-[var(--text-primary)]">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Filters */}
        <AnimatePresence initial={false}>
          {filtersOpen && (
            <motion.div
              id="work-filters-panel"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.15 : MOTION.duration.ui, ease: MOTION.easeOut }}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
                <div
                  className={`grid gap-4 ${
                    showSearch ? "md:grid-cols-[minmax(200px,1fr)_190px_210px]" : "sm:grid-cols-2"
                  }`}
                >
                  {showSearch && (
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        Search
                      </span>
                      <span className="relative block">
                        <Search
                          size={15}
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                        />
                        <input
                          type="search"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Title or technology"
                          className="min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                        />
                      </span>
                    </label>
                  )}

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Status
                    </span>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as ProjectStatus | "")}
                      className="min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
                    >
                      <option value="">All statuses</option>
                      {Object.entries(STATUS_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Technology
                    </span>
                    <select
                      value={technology}
                      onChange={(e) => setTechnology(e.target.value)}
                      className="min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
                    >
                      <option value="">All technologies</option>
                      {TECHNOLOGIES.map((tech) => (
                        <option key={tech} value={tech}>
                          {tech}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <fieldset className="mt-4">
                  <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Domains
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {DOMAIN_FILTERS.map((domain) => {
                      const selected = selectedDomains.includes(domain.id);
                      return (
                        <button
                          key={domain.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleDomain(domain.id)}
                          className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition active:scale-95 ${
                            selected
                              ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          {domain.label}
                        </button>
                      );
                    })}
                    {hasFilters && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-semibold text-[var(--text-primary)] underline underline-offset-4"
                      >
                        <X size={14} aria-hidden="true" /> Clear
                      </button>
                    )}
                  </div>
                </fieldset>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Equal-height Cards */}
        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 md:auto-rows-fr">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <WorkCard key={project.slug} project={project} index={index} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-8 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] p-10 text-center">
            <p className="font-semibold text-[var(--text-primary)]">No projects match these filters</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 min-h-10 cursor-pointer rounded-full bg-[var(--text-primary)] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--bg-canvas)]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
