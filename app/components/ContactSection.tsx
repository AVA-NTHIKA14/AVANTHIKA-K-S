"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, Check, CheckCircle2, Copy, Send } from "lucide-react";
import { CONTENT } from "../../content/content";
import { emitMascotCue, MOTION } from "../lib/motion";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });
  const [copiedToast, setCopiedToast] = useState(false);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter at least 2 characters for your name.";
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please enter at least 10 characters in your message.";
    }
    return next;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${CONTENT.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(CONTENT.contact.email);
    } catch {
      // Clipboard fallback ignored if blocked
    }
    setCopiedToast(true);
    emitMascotCue({ type: "celebrate" });
    window.setTimeout(() => setCopiedToast(false), 2600);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: "error",
        text: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        mode?: "server" | "mailto";
        error?: string;
      };

      if (response.ok && data.ok && data.mode === "server") {
        setStatus({
          type: "success",
          text: `Message sent directly to ${CONTENT.contact.email}. Thank you for reaching out.`,
        });
        setName("");
        setEmail("");
        setMessage("");
        setErrors({});
        emitMascotCue({ type: "celebrate" });
        return;
      }

      if (response.ok && data.mode === "mailto") {
        const mailtoUrl = buildMailtoUrl();
        window.location.href = mailtoUrl;
        setStatus({
          type: "success",
          text: `Pre-filled email draft ready for ${CONTENT.contact.email}.`,
        });
        emitMascotCue({ type: "celebrate" });
        return;
      }

      setStatus({
        type: "error",
        text: data.error || "Unable to submit form. Opening your email app instead.",
      });
      if (data.mode === "mailto") {
        window.location.href = buildMailtoUrl();
      }
    } catch {
      const mailtoUrl = buildMailtoUrl();
      window.location.href = mailtoUrl;
      setStatus({
        type: "success",
        text: `Opened email app with a pre-filled message for ${CONTENT.contact.email}.`,
      });
      emitMascotCue({ type: "celebrate" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              <span className="text-[var(--accent-primary)]">05 /</span> Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-semibold tracking-tight text-[var(--text-primary)]"
              style={{ fontSize: "var(--text-2xl)" }}
            >
              Get in Touch.
            </h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 180 12"
              fill="none"
              className="mt-1 h-2.5 w-36 text-[var(--accent-primary)] opacity-80"
            >
              <path
                d="M2 8.5C44 3.2 118 2.8 178 7.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-6 space-y-4">
              <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${CONTENT.contact.email}`}
                    className="break-all text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent-primary)]"
                  >
                    {CONTENT.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] active:scale-95"
                  >
                    {copiedToast ? (
                      <>
                        <Check size={13} className="text-[var(--accent-primary)]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" /> Copy email
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={CONTENT.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={CONTENT.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={CONTENT.contact.mulearn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                >
                  MuLearn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Workbench Dispatch Form */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="relative rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)] sm:p-8"
            >
              <span aria-hidden="true" className="pointer-events-none absolute left-3 top-2.5 font-mono text-[10px] leading-none text-[var(--border-strong)]">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute right-3 top-2.5 font-mono text-[10px] leading-none text-[var(--border-strong)]">+</span>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--border-subtle)] pb-3 font-mono text-xs text-[var(--text-secondary)]">
                <span>TO: {CONTENT.contact.email}</span>
                <span className="text-[var(--accent-primary)]">{CONTENT.contact.location}</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Your name"
                    className="min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="you@example.com"
                    className="min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Tell me about a project, role, or collaboration..."
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type !== "idle" && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2 rounded-[var(--radius-md)] border px-3.5 py-2.5 text-xs font-medium ${
                    status.type === "success"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--bg-canvas)] transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={14} aria-hidden="true" />
                  {submitting ? "Sending..." : "Send message"}
                </button>

                <a
                  href="#hero"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  Back To Top ↑
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Copy-email Toast */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: MOTION.duration.fast, ease: MOTION.easeOut }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-[var(--shadow-md)]"
          >
            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-[var(--accent-primary)]" aria-hidden="true" />
              Copied {CONTENT.contact.email}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
