"use client";

import { CONTENT } from "../../content/content";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const resumeUrl = CONTENT.resumes[0]?.url ?? "/resume";

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-12 transition-colors">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-8">
        <p className="text-xs font-medium text-[var(--text-secondary)]">
          © {currentYear} {CONTENT.person.name}. All rights reserved.
        </p>

        <nav aria-label="Footer links" className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold">
          <a
            href={CONTENT.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1 text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a
            href={CONTENT.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1 text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a
            href={CONTENT.contact.mulearn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1 text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
          >
            MuLearn <span aria-hidden="true">↗</span>
          </a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1 text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-4 transition hover:text-[var(--accent-primary)]"
          >
            Resume <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <p className="font-mono text-xs text-[var(--text-secondary)]">{CONTENT.footer.closingLine}</p>
      </div>
    </footer>
  );
}
