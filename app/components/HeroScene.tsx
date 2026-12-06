"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { CONTENT } from "../../content/content";
import { emitMascotCue } from "../lib/motion";
import BuilderBadge from "./BuilderBadge";
import HeroParticles from "./HeroParticles";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const parallaxItems = gsap.utils.toArray<HTMLElement>("[data-parallax-depth]");
      for (const el of parallaxItems) {
        const depth = Number(el.dataset.parallaxDepth || "0.3");
        gsap.to(el, {
          y: () => -depth * 56,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const handleGetInTouch = () => {
    emitMascotCue({ type: "celebrate" });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden bg-[var(--bg-canvas)] pb-24 pt-24 sm:pb-14 sm:pt-28"
    >
      {/* Masked ambient particles confined to right side & outer edges */}
      <HeroParticles />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Verbatim Headline, Bio, Role-seeking line & CTAs (visible immediately for optimal LCP) */}
        <div className="lg:col-span-7">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-[var(--shadow-sm)]">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {CONTENT.person.name.toUpperCase()} · {CONTENT.person.roleBadge}
          </p>

          <h1
            id="hero-heading"
            className="max-w-[18ch] font-semibold leading-[1.06] tracking-tight text-[var(--text-primary)]"
            style={{ fontSize: "var(--text-3xl)" }}
          >
            {CONTENT.person.headline}
          </h1>
          {/* Hand-sketched pen underline accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 14"
            fill="none"
            className="mt-1.5 h-3 w-44 text-[var(--accent-primary)] opacity-80 sm:w-52"
          >
            <path
              d="M3 10.5C58 4.2 142 3.1 217 8.8"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M28 12.2C88 8.4 156 8.2 198 11.1"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.45"
            />
          </svg>

          <p className="mt-5 max-w-[60ch] text-[var(--text-secondary)]" style={{ fontSize: "var(--text-lg)" }}>
            {CONTENT.person.subHeadline}
          </p>

          {/* Verbatim role-seeking sentence from content.ts */}
          {CONTENT.person.bio[1] && (
            <p className="mt-4 max-w-[60ch] text-sm leading-6 text-[var(--text-secondary)]">
              {CONTENT.person.bio[1]}
            </p>
          )}

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#work"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--text-primary)] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--bg-canvas)] shadow-[var(--shadow-md)] transition hover:opacity-90 active:scale-95"
            >
              {CONTENT.cta.primaryLabel}
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </MagneticButton>

            <MagneticButton
              onClick={handleGetInTouch}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] shadow-[var(--shadow-sm)] transition hover:border-[var(--accent-primary)] active:scale-95"
            >
              <Mail size={15} aria-hidden="true" />
              {CONTENT.cta.secondaryLabel}
            </MagneticButton>
          </div>

          {/* Role focus links from content */}
          <nav aria-label="Explore projects by role" className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            {Object.entries(CONTENT.roleFocuses).map(([key, role], index) => (
              <span key={key} className="inline-flex items-center gap-4">
                {index > 0 && (
                  <span aria-hidden="true" className="text-[var(--border-strong)]">
                    /
                  </span>
                )}
                <Link
                  href={`/?focus=${key}#work`}
                  className="animated-underline inline-flex min-h-9 items-center gap-1 font-medium text-[var(--text-primary)]"
                >
                  {role.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>

        {/* Right: Standalone Professional Hanging Lanyard ID Pass */}
        <div className="relative flex justify-center lg:col-span-5">
          <div data-parallax-depth="0.2">
            <BuilderBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
