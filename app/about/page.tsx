import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { CONTENT } from "../../content/content";

export const metadata: Metadata = {
  title: "About",
  description: CONTENT.seo.description,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const education = CONTENT.education[0];

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] px-4 pb-20 pt-28 text-[var(--text-secondary)] sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-[1120px]">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={15} aria-hidden="true" /> Back to home
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              About
            </p>
            <h1
              className="mt-2 font-semibold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: "var(--text-3xl)" }}
            >
              {CONTENT.person.name}
            </h1>
            <div className="mt-6 space-y-4 text-lg leading-8">
              {CONTENT.person.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <Image
                src={CONTENT.person.avatarSrc}
                alt={CONTENT.person.avatarAlt}
                width={320}
                height={380}
                priority
                className="mx-auto h-auto w-full max-w-[260px] rounded-[var(--radius-lg)] object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {education && (
            <section className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Education
              </h2>
              <p className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
                {education.degree}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{education.institution}</p>
              <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                {education.period}
                {education.status ? ` · ${education.status}` : ""}
                {education.cgpa ? ` · CGPA ${education.cgpa}` : ""}
              </p>
              <p className="mt-4 text-sm text-[var(--text-primary)]">{CONTENT.contact.location}</p>
            </section>
          )}

          <section className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Recognition &amp; Design Portfolio
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              {CONTENT.certifications.map((cert) => (
                <li key={cert.title} className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[var(--text-primary)]">{cert.title}</span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ""}
                  </span>
                </li>
              ))}
            </ul>
            {CONTENT.designPortfolioUrl && (
              <a
                href={CONTENT.designPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] underline underline-offset-4"
              >
                Figma portfolio <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </section>
        </div>

        <section className="mt-12">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Tools and technologies
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {CONTENT.skills.map((group) => (
              <div
                key={group.title}
                className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <h3 className="font-semibold text-[var(--text-primary)]">{group.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
