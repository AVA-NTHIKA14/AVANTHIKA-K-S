# Design Notes

## 1. Design Tokens (`app/tokens.css`)
All visual tokens are declared once as CSS custom properties in `:root` (light) and `html.dark` (dark), with automatic `prefers-color-scheme` detection plus manual override via `ThemeProvider` (`localStorage.theme`) without FOUC:

- **Color Palette (WCAG 2.2 AA contrast):**
  - Light: `--bg-canvas: #eaf4fc`, `--bg-surface: #ffffff`, `--text-primary: #09090b`, `--text-secondary: #3f3f46`, `--accent-primary: #0369a1`.
  - Dark: `--bg-canvas: #000000`, `--bg-surface: #09090b`, `--text-primary: #fafafa`, `--text-secondary: #d4d4d8`, `--accent-primary: #22d3ee`.
- **Typography (max 2 typefaces):**
  - `--font-sans`: Geist Sans (`GeistVF.woff`, local variable font).
  - `--font-mono`: Geist Mono (`GeistMonoVF.woff`, local variable font), minimum `12px` for UI labels.
  - Fluid scale via `clamp()` (`--text-xs` through `--text-3xl`).
- **Spacing & Geometry:**
  - 8pt spacing scale (`--space-1: 0.5rem` up to `--space-14: 7rem`).
  - Radii: `--radius-sm` (8px), `--radius-md` (12px), `--radius-lg` (16px), `--radius-xl` (24px), `--radius-pill` (9999px).

## 2. Motion Principles (`app/lib/motion.ts`)
- **Durations & Easings:**
  - Micro-interactions / UI transitions: `150ms–400ms` (`--duration-fast` to `--duration-slow`) using `--ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) for entering and `--ease-in` for leaving.
  - Scroll / section reveals: `<= 800ms` (`--duration-reveal: 650ms`).
- **GPU Compositing & Offscreen Pausing:**
  - Hero particles pause via `IntersectionObserver` and `document.visibilitychange`, mask away from left hero typography, and reduce particle density on mobile viewports.
  - Animations stick to `transform` and `opacity` (and lightweight `scaleY` spine drawing via GSAP ScrollTrigger).
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Disables lanyard swing/drag physics, particle motion, card tilt/parallax, GSAP ScrollTrigger spine scrubbing, and diagonal wave delays; preserves simple fades and static states.

## 3. Auto-Numbered Timeline Rule (`app/components/CodedTimeline.tsx`)
Because `content/content.ts` leaves raw timeline `code` values as `null`, `CodedTimeline` generates deterministic identifiers at render time without mutating `content/content.ts`:
- Entries are grouped by `kind` (`experience` first, `education` second) and sorted chronologically by start year parsed from `period`.
- Experience entries receive `[E-01]`, `[E-02]`, `[E-03]`...
- Education entries receive `[ED-01]`...
- As each entry enters viewport visibility, its rail dot aligns to the card top and activates (`data-active="true"`).

## 4. GitHub Contribution Graph (`app/lib/github.ts` & `DesignerWhoCodes.tsx`)
- Fetches live GitHub contribution data for `@AVA-NTHIKA14` and slices the most recent **52 weeks** (`364` days), caching the last successful live snapshot in memory and falling back to a deterministic 52-week static snapshot if offline/rate-limited.
- Cells animate in as a staggered diagonal wave (`(weekIndex + dayIndex) * 10ms`) when entering view and expose keyboard/mouse tooltips (`YYYY-MM-DD · <level>`).
