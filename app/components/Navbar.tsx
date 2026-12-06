"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { CONTENT } from "../../content/content";
import { MOTION } from "../lib/motion";
import { useTheme } from "./ThemeProvider";

const HOME_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "work", label: "Work" },
  { id: "designer-who-codes", label: "Practice" },
  { id: "timeline", label: "Timeline" },
  { id: "contact", label: "Contact" },
];

const ROUTE_LINKS = [
  { href: "/experiments", label: "Experiments" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 240, damping: 30, restDelta: 0.001 });

  const resumeUrl = CONTENT.resumes[0]?.url ?? "/resume";

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const elements = HOME_SECTIONS.map((s) => document.getElementById(s.id));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    for (const el of elements) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  // Mobile drawer Escape key & focus trap
  useEffect(() => {
    if (!menuOpen) return;

    const firstDrawerLink = drawerRef.current?.querySelector<HTMLElement>("a, button");
    const focusTimer = window.setTimeout(() => {
      firstDrawerLink?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key !== "Tab" || !drawerRef.current) return;
      const drawerFocusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      );
      const focusables = [
        ...(menuButtonRef.current ? [menuButtonRef.current] : []),
        ...drawerFocusables,
      ];
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/92 backdrop-blur-md"
          : "border-b border-transparent bg-[var(--bg-canvas)]/65 backdrop-blur-sm"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 transition-[height] duration-300 sm:gap-4 sm:px-8 lg:px-12 ${
          scrolled ? "h-14 sm:h-16" : "h-16 sm:h-20"
        }`}
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full text-xs font-bold tracking-tight text-[var(--text-primary)] sm:gap-2.5 sm:text-base"
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-[var(--text-primary)] font-mono text-[9px] font-black uppercase text-[var(--bg-canvas)] sm:size-8 sm:text-[10px]">
            aks
          </span>
          <span>{CONTENT.person.name}</span>
        </Link>

        {/* Desktop Nav (1280px+ to prevent 1024px overflow) */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {HOME_SECTIONS.map((section) => {
            const isActive = pathname === "/" && activeSection === section.id;
            return (
              <Link
                key={section.id}
                href={section.id === "hero" ? "/" : `/#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : "navActivePill"}
                    transition={{ duration: MOTION.duration.ui, ease: MOTION.easeOut }}
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  />
                )}
                {section.label}
              </Link>
            );
          })}
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-[var(--border-subtle)]" />
          {ROUTE_LINKS.map((route) => {
            const isActive = pathname === route.href;
            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] active:scale-95 sm:size-10"
          >
            {theme === "dark" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
          </button>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--text-primary)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--bg-canvas)] transition hover:opacity-90 active:scale-95 sm:min-h-10 sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
          >
            Resume <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] sm:size-10 xl:hidden"
          >
            {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[var(--accent-primary)] opacity-80"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            ref={drawerRef}
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: MOTION.duration.fast, ease: MOTION.easeOut }}
            className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 shadow-lg xl:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {HOME_SECTIONS.map((section) => (
                <Link
                  key={section.id}
                  href={section.id === "hero" ? "/" : `/#${section.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  {section.label}
                </Link>
              ))}
              {ROUTE_LINKS.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  {route.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
