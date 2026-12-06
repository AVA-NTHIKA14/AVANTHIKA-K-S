"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "interactive" | "text" | "hidden";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointerMq = window.matchMedia("(pointer: fine)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      setEnabled(finePointerMq.matches && !reducedMotionMq.matches);
    };
    updateAvailability();

    finePointerMq.addEventListener("change", updateAvailability);
    reducedMotionMq.addEventListener("change", updateAvailability);
    return () => {
      finePointerMq.removeEventListener("change", updateAvailability);
      reducedMotionMq.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode("default");
        return;
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setMode("hidden");
        return;
      }

      if (target.closest('[data-cursor="subtle"]')) {
        setMode("text");
        return;
      }

      if (target.closest('a, button, [role="button"]')) {
        setMode("interactive");
        return;
      }

      if (target.closest("p, h1, h2, h3, h4, h5, h6, li, dt, dd, label, figcaption")) {
        setMode("text");
        return;
      }

      setMode("default");
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible || mode === "hidden") {
    return null;
  }

  const ringSize = mode === "interactive" ? 34 : mode === "text" ? 14 : 24;
  const ringOpacity = mode === "text" ? 0 : mode === "interactive" ? 0.8 : 0.4;
  const dotSize = mode === "text" ? 4 : mode === "interactive" ? 5 : 6;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {/* Hollow outer ring (never fills behind card labels) */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: ringOpacity,
          borderColor:
            mode === "interactive" ? "var(--accent-primary)" : "var(--text-primary)",
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="fixed left-0 top-0 rounded-full border border-solid bg-transparent"
      />
      {/* Precision center dot */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: dotSize,
          height: dotSize,
          opacity: mode === "text" ? 0.55 : 0.9,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 rounded-full bg-[var(--accent-primary)]"
      />
    </div>
  );
}
