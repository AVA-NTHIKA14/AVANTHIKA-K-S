"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const init = () => {
      const isMobile = window.innerWidth < 768;
      const count = isMobile ? 16 : 42;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.14,
        r: i % 5 === 0 ? 1.6 : 1.0,
        alpha: i % 4 === 0 ? 0.55 : 0.3,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (const p of particles) {
        if (!shouldReduceMotion) {
          p.x = (p.x + p.vx + width) % width;
          p.y = (p.y + p.vy + height) % height;
        }
        const twinkle = shouldReduceMotion ? 1 : 0.55 + 0.45 * Math.sin(t * 1.4 + p.phase);
        ctx.fillStyle = `rgba(34, 211, 238, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      if (!isVisible || !isTabVisible || shouldReduceMotion) return;
      drawFrame(time);
      rafId = requestAnimationFrame(loop);
    };

    const startOrStop = () => {
      cancelAnimationFrame(rafId);
      if (shouldReduceMotion) {
        drawFrame(0);
      } else if (isVisible && isTabVisible) {
        rafId = requestAnimationFrame(loop);
      }
    };

    resize();
    startOrStop();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        startOrStop();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      startOrStop();
    };
    const onResize = () => {
      resize();
      if (shouldReduceMotion) drawFrame(0);
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden h-full w-full dark:block"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, transparent 42%, rgba(0,0,0,0.45) 62%, black 85%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, transparent 42%, rgba(0,0,0,0.45) 62%, black 85%)",
      }}
    />
  );
}
