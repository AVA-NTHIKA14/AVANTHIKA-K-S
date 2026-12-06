"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, Copy } from "lucide-react";
import { CONTENT } from "../../content/content";
import portraitImg from "../../public/images/figma/avanthika-portrait.png";

export default function BuilderBadge({ swayKey = 0 }: { swayKey?: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [copiedHandle, setCopiedHandle] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const swayControls = useAnimationControls();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const dragX = useMotionValue(0);

  const springCfg = { stiffness: 220, damping: 20 };
  // Max 8 degree 3D tilt toward cursor
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), springCfg);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), springCfg);
  const pendulumSwing = useSpring(useTransform(dragX, [-36, 36], [10, -10]), {
    stiffness: 180,
    damping: 12,
  });

  const glareX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), springCfg);
  const glareY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), springCfg);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22) 0%, rgba(34,211,238,0.1) 34%, transparent 70%)`
  );

  // Initial load spring swing
  useEffect(() => {
    if (shouldReduceMotion) return;
    swayControls.start({
      rotate: [-6.5, 4, -2.2, 1, 0],
      transition: { duration: 1.4, ease: "easeOut" },
    });
  }, [shouldReduceMotion, swayControls]);

  useEffect(() => {
    if (shouldReduceMotion || swayKey === 0) return;
    swayControls.start({
      rotate: [0, 3, -1.8, 0.8, 0],
      transition: { duration: 0.75, ease: "easeOut" },
    });
  }, [swayKey, shouldReduceMotion, swayControls]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const handleCopyHandle = () => {
    navigator.clipboard?.writeText(CONTENT.designerWhoCodes.githubUsername);
    setCopiedHandle(true);
    window.setTimeout(() => setCopiedHandle(false), 1800);
  };

  const handleConnectClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="relative mx-auto flex flex-col items-center select-none"
      style={{ perspective: "1100px" }}
    >
      {/* Hanging Lanyard Anchor */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={swayControls}
        style={
          shouldReduceMotion
            ? undefined
            : { originX: 0.5, originY: 0, rotate: pendulumSwing }
        }
        drag={shouldReduceMotion ? false : true}
        dragConstraints={{ top: -6, bottom: 8, left: -24, right: 24 }}
        dragElastic={0.28}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 220, bounceDamping: 13 }}
        whileDrag={shouldReduceMotion ? undefined : { scale: 1.02 }}
        onDragEnd={() => dragX.set(0)}
        className={`relative flex w-[296px] origin-top flex-col items-center sm:w-[320px] ${
          shouldReduceMotion ? "" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        {/* Woven Nylon Lanyard Ribbon + Machined Metal Clasp */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 -mb-[20px] flex flex-col items-center"
        >
          <div className="relative h-12 w-7 overflow-hidden rounded-t-sm border-x border-zinc-500/40 bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 shadow-sm">
            {/* Subtle woven edge stitching */}
            <div className="absolute inset-y-0 left-1 w-px border-l border-dashed border-cyan-300/35" />
            <div className="absolute inset-y-0 right-1 w-px border-r border-dashed border-cyan-300/35" />
          </div>
          <svg
            width="46"
            height="46"
            viewBox="0 0 46 46"
            fill="none"
            className="-mt-1 drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)]"
          >
            <defs>
              <linearGradient id="clip-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f4f4f5" />
                <stop offset="45%" stopColor="#a1a1aa" />
                <stop offset="100%" stopColor="#52525b" />
              </linearGradient>
            </defs>
            <rect x="12" y="2" width="22" height="8" rx="3" fill="url(#clip-metal)" stroke="#3f3f46" strokeWidth="1" />
            <circle cx="23" cy="18" r="9.5" stroke="url(#clip-metal)" strokeWidth="3.5" />
            <rect x="18" y="24" width="10" height="19" rx="3.5" fill="url(#clip-metal)" stroke="#27272a" strokeWidth="1" />
            <circle cx="23" cy="30" r="2" fill="#27272a" />
          </svg>
        </div>

        {/* Studio Conference Credential Card */}
        <motion.div
          style={{
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
            boxShadow:
              "0 32px 72px -18px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(255,255,255,0.06)",
          }}
          className="relative w-full overflow-hidden rounded-[24px] border border-white/15 bg-[linear-gradient(155deg,#171b24_0%,#0c0f15_55%,#06070a_100%)] p-5 text-left ring-1 ring-inset ring-white/10"
        >
          {/* Specular glare & subtle foil edge shimmer */}
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground, opacity: isHovered && !shouldReduceMotion ? 1 : 0 }}
            className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          />

          {/* Subtle corner micro-grid backdrop behind top half */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 opacity-[0.07]"
            style={{
              backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />

          {/* Die-Cut Lanyard Slot */}
          <div className="relative z-10 mx-auto mb-4 h-[10px] w-[54px] rounded-full border border-white/25 bg-[#040507] shadow-[inset_0_2px_4px_rgba(0,0,0,0.95)]" />

          {/* Top Credential Bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex size-5 items-center justify-center rounded bg-white/10 font-mono text-[9px] font-bold tracking-tighter text-white">
                AKS
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-zinc-300">
                {CONTENT.person.roleBadge.split(",")[0]}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Builder
            </span>
          </div>

          {/* Center Studio Portrait Medallion + Identity Block */}
          <div className="relative z-10 flex flex-col items-center py-6 text-center">
            <div className="relative flex size-[124px] items-center justify-center rounded-full border border-cyan-400/25 bg-[radial-gradient(circle,#1e293b_0%,#090a0f_72%)] p-1.5 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.85)]">
              <div className="relative size-full overflow-hidden rounded-full border border-white/20 bg-zinc-200">
                <Image
                  src={portraitImg}
                  alt={CONTENT.person.avatarAlt}
                  priority
                  className="h-full w-full object-cover object-top transition-transform duration-500"
                  style={{ transform: isHovered && !shouldReduceMotion ? "scale(1.04)" : "scale(1)" }}
                />
              </div>
            </div>

            <p className="mt-4 text-xl font-bold tracking-tight text-white">
              {CONTENT.person.name}
            </p>
            <p className="mt-1 font-mono text-xs font-medium text-cyan-300">
              {CONTENT.education[0]?.institution ?? CONTENT.person.roleBadge}
            </p>
            <p className="mt-0.5 text-xs text-zinc-400">
              {CONTENT.contact.location}
            </p>
          </div>

          {/* Tactile Barcode & Focus Strip */}
          <div className="relative z-10 flex items-center justify-between gap-3 border-y border-dashed border-white/15 py-2.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Product · Frontend · ECE
            </span>
            {/* Decorative vector credential bars (non-alphanumeric) */}
            <svg width="46" height="14" viewBox="0 0 46 14" fill="none" aria-hidden="true" className="opacity-55">
              <rect x="0" y="1" width="2" height="12" fill="#e4e4e7" />
              <rect x="4" y="1" width="1" height="12" fill="#e4e4e7" />
              <rect x="7" y="1" width="3" height="12" fill="#22d3ee" />
              <rect x="12" y="1" width="1.5" height="12" fill="#e4e4e7" />
              <rect x="16" y="1" width="2.5" height="12" fill="#e4e4e7" />
              <rect x="21" y="1" width="1" height="12" fill="#e4e4e7" />
              <rect x="24" y="1" width="2" height="12" fill="#e4e4e7" />
              <rect x="28" y="1" width="1" height="12" fill="#22d3ee" />
              <rect x="31" y="1" width="3" height="12" fill="#e4e4e7" />
              <rect x="36" y="1" width="1.5" height="12" fill="#e4e4e7" />
              <rect x="40" y="1" width="2" height="12" fill="#e4e4e7" />
              <rect x="44" y="1" width="2" height="12" fill="#e4e4e7" />
            </svg>
          </div>

          {/* Credential Actions */}
          <div className="relative z-20 mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleCopyHandle}
              aria-label={copiedHandle ? "GitHub handle copied" : "Copy GitHub handle"}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-semibold text-zinc-200 transition hover:border-white/35 hover:text-white"
            >
              {copiedHandle ? (
                <>
                  <Check size={12} className="text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" />
                  <span>@{CONTENT.designerWhoCodes.githubUsername}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleConnectClick}
              className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-4 text-xs font-bold tracking-wide text-zinc-950 shadow-sm transition hover:bg-cyan-50 active:scale-95"
            >
              <span>Connect me</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
