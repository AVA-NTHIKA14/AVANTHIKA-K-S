import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Cpu, Github, Layers } from "lucide-react";
import { CONTENT, DOMAIN_LABELS } from "../../../content/content";
import type { ProjectStatus } from "../../types";

const STATUS: Record<ProjectStatus, string> = {
  completed: "Completed",
  prototype: "Prototype",
  "in-progress": "In progress",
  research: "Research",
  archived: "Archived",
};

export function generateStaticParams() {
  return CONTENT.projects
    .filter((p) => p.visibility === "public")
    .map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = CONTENT.projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.subtitle}. ${project.description}`,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
  };
}

function SectionBlock({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-[var(--border-subtle)] pt-10">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function HardwareSignalDiagram() {
  const nodes = [
    { label: "Touch Patterns", sub: "1x / 2x / 3x / Hold" },
    { label: "ESP32", sub: "Gesture + Wi-Fi MCU" },
    { label: "OLED + Alerts", sub: "Local feedback + Email" },
  ];
  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
          <Cpu size={14} aria-hidden="true" /> Care-Ring Signal Architecture
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">CONCEPTUAL FLOW</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {nodes.map((node, idx) => (
          <div
            key={node.label}
            className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
              0{idx + 1}
            </span>
            <p className="mt-2 font-semibold text-[var(--text-primary)]">{node.label}</p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{node.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SensorPipelineDiagram() {
  const stages = [
    { label: "Mobile Sensors", sub: "Accelerometer · Gyro · GPS" },
    { label: "Signal Alignment", sub: "Timestamp & Orientation" },
    { label: "Hazard Map", sub: "Crowd-sourced markers" },
  ];
  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          <Layers size={14} aria-hidden="true" /> RoadSense Sensor Pipeline
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">PROPOSED FLOW</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {stages.map((stage, idx) => (
          <div
            key={stage.label}
            className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
              0{idx + 1}
            </span>
            <p className="mt-2 font-semibold text-[var(--text-primary)]">{stage.label}</p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{stage.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function isMeaningfulField(value?: string): value is string {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return !(
    normalized === "team details not supplied." ||
    normalized === "process details were not supplied." ||
    normalized === "user testing and outcome details were not supplied." ||
    normalized === "build outcome and evaluation details were not supplied."
  );
}

export default function WorkCaseStudy({ params }: { params: { slug: string } }) {
  const projects = CONTENT.projects.filter((p) => p.visibility === "public");
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(i + projects.length - 1) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const hasLinks = Boolean(project.liveUrl || project.githubUrl || project.videoUrl);
  const hasTools = Boolean(project.technologyStack?.length);
  const processText = isMeaningfulField(project.process) ? project.process : undefined;
  const builtText = isMeaningfulField(project.whatIBuilt) ? project.whatIBuilt : undefined;
  const outcomeText = isMeaningfulField(project.outcome) ? project.outcome : undefined;
  const teamText = isMeaningfulField(project.team) ? project.team : undefined;
  const hasProcess = Boolean(processText || builtText);

  const tocItems = [
    ...(project.description || project.objectives?.length ? [{ id: "overview", label: "Overview" }] : []),
    ...(project.contribution ? [{ id: "role", label: "Role" }] : []),
    ...(hasTools ? [{ id: "tools", label: "Tools" }] : []),
    ...(project.problem ? [{ id: "problem", label: "Problem" }] : []),
    ...(hasProcess ? [{ id: "process", label: "Process" }] : []),
    ...(outcomeText ? [{ id: "outcome", label: "Outcome" }] : []),
    ...(project.futureImprovements?.length ? [{ id: "improvements", label: "Improvements" }] : []),
    ...(hasLinks ? [{ id: "links", label: "Links" }] : []),
  ];

  const metaItems: { label: string; node: React.ReactNode }[] = [
    ...(project.contribution
      ? [{ label: "Role", node: project.contribution }]
      : []),
    {
      label: "Status",
      node: (
        <>
          {STATUS[project.status]}
          {project.period ? ` · ${project.period}` : ""}
        </>
      ),
    },
    ...(teamText ? [{ label: "Team", node: teamText }] : []),
    ...(project.liveUrl
      ? [
          {
            label: "Direct Link",
            node: (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                Live project <span aria-hidden="true">↗</span>
              </a>
            ),
          },
        ]
      : project.githubUrl
        ? [
            {
              label: "Direct Link",
              node: (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] underline underline-offset-4"
                >
                  GitHub repository <span aria-hidden="true">↗</span>
                </a>
              ),
            },
          ]
        : []),
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)]">
      <div className="mx-auto max-w-[1120px] px-4 pb-10 pt-28 sm:px-8 sm:pt-36">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
          <Link href="/" className="hover:text-[var(--text-primary)]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/#work" className="hover:text-[var(--text-primary)]">
            Work
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[var(--text-primary)]">{project.title}</span>
        </nav>

        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
          {project.projectType} · {project.domains.map((d) => DOMAIN_LABELS[d]).join(" · ")}
        </p>

        <h1 className="mt-3 font-semibold tracking-tight text-[var(--text-primary)]" style={{ fontSize: "var(--text-3xl)" }}>
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--text-muted)]">
          {project.subtitle}. {project.tagline}
        </p>

        <dl
          className={`mt-10 grid gap-6 border-y border-[var(--border-subtle)] py-6 text-sm sm:grid-cols-2 ${
            metaItems.length >= 4 ? "lg:grid-cols-4" : metaItems.length === 3 ? "lg:grid-cols-3" : ""
          }`}
        >
          {metaItems.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {item.label}
              </dt>
              <dd className="mt-1.5 font-medium text-[var(--text-primary)]">{item.node}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto max-w-[1120px] px-4 pb-12 sm:px-8">
        {project.screenshots?.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {project.screenshots.map((screenshot) => (
              <figure
                key={screenshot.src}
                className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2"
              >
                <Image
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.viewport === "desktop" ? 1440 : 390}
                  height={screenshot.viewport === "desktop" ? 900 : 844}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="mx-auto h-auto max-h-[420px] w-auto max-w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] object-contain"
                />
                {screenshot.caption && (
                  <figcaption className="mt-2 px-2 text-xs text-[var(--text-muted)]">
                    {screenshot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : project.slug === "carering" ? (
          <HardwareSignalDiagram />
        ) : project.slug === "roadsense" ? (
          <SensorPipelineDiagram />
        ) : null}
      </div>

      <div className="mx-auto grid max-w-[1120px] gap-12 px-4 pb-20 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Contents
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <article className="space-y-12">
          {(project.description || project.objectives?.length) && (
            <section id="overview" className="scroll-mt-28">
              <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Overview
              </h2>
              <p className="text-base leading-7">{project.description}</p>
              {project.objectives?.length ? (
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--text-muted)]">
                  {project.objectives.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          )}

          {project.contribution && (
            <SectionBlock id="role" title="Role">
              <p className="text-base leading-7">{project.contribution}</p>
            </SectionBlock>
          )}

          {hasTools && (
            <SectionBlock id="tools" title="Tools & Stack">
              <ul className="flex flex-wrap gap-2">
                {project.technologyStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </SectionBlock>
          )}

          {project.problem && (
            <SectionBlock id="problem" title="Problem">
              <p className="text-base leading-7">{project.problem}</p>
            </SectionBlock>
          )}

          {hasProcess && (
            <SectionBlock id="process" title="Process & Execution">
              <div className="space-y-4">
                {processText && <p className="text-base leading-7">{processText}</p>}
                {builtText && <p className="text-base leading-7">{builtText}</p>}
              </div>
            </SectionBlock>
          )}

          {outcomeText && (
            <SectionBlock id="outcome" title="Outcome">
              <p className="text-base leading-7">{outcomeText}</p>
            </SectionBlock>
          )}

          {project.futureImprovements?.length ? (
            <SectionBlock id="improvements" title="Improvements">
              <ul className="list-disc space-y-2 pl-5 text-base leading-7 text-[var(--text-muted)]">
                {project.futureImprovements.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </SectionBlock>
          ) : null}

          {hasLinks && (
            <SectionBlock id="links" title="Links">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">{project.title}</h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{project.subtitle}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                    >
                      <Github size={14} aria-hidden="true" /> Source <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--bg-canvas)]"
                    >
                      Live project <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </SectionBlock>
          )}
        </article>
      </div>

      <nav
        aria-label="Case study navigation"
        className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] px-4 py-8 text-sm sm:px-8"
      >
        <Link href={`/work/${prev.slug}`} className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)] hover:underline underline-offset-4">
          <span aria-hidden="true">←</span> {prev.title}
        </Link>
        <Link href="/#work" className="text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]">
          Selected projects
        </Link>
        <Link href={`/work/${next.slug}`} className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)] hover:underline underline-offset-4">
          {next.title} <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </main>
  );
}
