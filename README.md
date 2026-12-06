# Avanthika K S — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS portfolio for a designer-who-codes, driven by a single typed content source in `content/content.ts`.

## Tech Stack
- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling & Tokens:** Tailwind CSS + CSS Custom Properties (`app/tokens.css`, `app/globals.css`)
- **Animation:** Framer Motion, GSAP + ScrollTrigger, `@figma/expressive-components` (WebGPU `ShaderEffect`)
- **Images:** `next/image` configured for AVIF & WebP (`next.config.mjs`)

## Content Schema (`content/content.ts`)
All copy, project details, timeline entries, bios, links, and media paths live in `content/content.ts`:
- `person`: Name, role badge, headline, subheadline, bio paragraphs, avatar path & alt text.
- `heroScene`: Desk/mat illustration and parallax project objects (`id`, `label`, `depth`, `imageSrc`, `alt`, `href`).
- `projects`: Case studies rendered in `WorkGrid` and `/work/[slug]` (with `/projects/[slug]` redirecting to `/work/[slug]`).
- `designerWhoCodes`: Narrative + `githubUsername` for the build-time GitHub contribution graph (`app/lib/github.ts`).
- `experiments`: Demo/prototype entries for `/experiments`.
- `photography`: Gallery images (`src`, `alt`, `caption`, `width`, `height`) for `PhotographyGallery` and its keyboard lightbox.
- `timeline`: Ordered `experience` and `education` entries with optional `[E-xx]` codes.
- `skills`, `certifications`, `designWorks`, `resumes`, `contact`, `footer`, `seo`.

Any missing fields or media assets are tracked with `TODO` markers and listed in `MISSING_CONTENT.md`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Lint

```bash
npm run build
npm run lint
npm run start
```

## Deploy to Vercel
1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (Next.js preset is auto-detected).
3. Deploy — `sitemap.xml`, `robots.txt`, and `opengraph-image` are generated automatically at build time.
