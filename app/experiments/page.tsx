import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { CONTENT } from "../../content/content";

export const metadata: Metadata = {
  title: "Experiments",
  description: `Demos and prototypes by ${CONTENT.person.name}.`,
  alternates: {
    canonical: "/experiments",
  },
};

export default function ExperimentsPage() {
  const experiments = CONTENT.experiments;

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] px-4 pb-20 pt-28 text-[var(--text-secondary)] sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-[1200px]">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={15} aria-hidden="true" /> Back to home
        </Link>

        <div className="mt-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Playground
          </p>
          <h1
            className="mt-2 font-semibold tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: "var(--text-3xl)" }}
          >
            Experiments
          </h1>
        </div>

        {experiments.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {experiments.map((exp) => (
              <article
                key={exp.slug}
                className="flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                {exp.coverImage && exp.coverAlt && (
                  <Image
                    src={exp.coverImage}
                    alt={exp.coverAlt}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="mb-4 aspect-video w-full rounded-[var(--radius-md)] object-cover"
                  />
                )}
                <p className="font-mono text-xs text-[var(--text-muted)]">{exp.year}</p>
                <h2 className="mt-1 text-xl font-semibold text-[var(--text-primary)]">{exp.title}</h2>
                <p className="mt-2 flex-1 text-sm text-[var(--text-muted)]">{exp.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-xs"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-4 border-t border-[var(--border-subtle)] pt-3 text-sm">
                  {exp.demoUrl && (
                    <a href={exp.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)]">
                      Demo <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                  {exp.sourceUrl && (
                    <a href={exp.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                      <Github size={14} aria-hidden="true" /> Source
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Experiments archive
            </p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Interactive demos and standalone prototypes will appear here once added.
            </p>
            <Link
              href="/#work"
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--bg-canvas)]"
            >
              View my work <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
