# Missing Content & Assets Checklist

Per the content rules, no existing copy, project details, metrics, or image alt text in `content/content.ts` were invented, paraphrased, or edited. Incomplete items render clean fallback visuals on the site and are tracked below instead of visible `"TODO"` labels.

## 1. Hero Scene Objects (`CONTENT.heroScene`)
- `CONTENT.heroScene.matAsset` & `matAlt`: Desk/mat illustration path and alt text are not supplied.
- `CONTENT.heroScene.objects` (tiles link to case studies with domain icons until bespoke artwork is added):
  - `carering` (`imageSrc`, `alt`): Hardware object illustration/photo missing.
  - `koode-ai` (`imageSrc`, `alt`): Object illustration/photo missing.
  - `roadsense` (`imageSrc`, `alt`): Object illustration/photo missing.

## 2. Work Cover Media, Video Previews & Case Study Fields (`CONTENT.projects`)
- **Missing cover images & hover videos:**
  - `lsg-track`: Has desktop & mobile screenshots in `/public/images/projects/lsg-track/`. Optional hover `videoUrl` missing.
  - `carering`: Cover image, alt text, and hover `videoUrl` missing (`/public/images/projects/care-ring/` contains only `.gitkeep`).
  - `adaptive-windshield-wiper`: Cover image, alt text, and hover `videoUrl` missing (`/public/images/projects/adaptive-wiper/` contains only `.gitkeep`).
  - `roadsense`: Cover image, alt text, and hover `videoUrl` missing.
  - `koode-ai`: Cover image, alt text, and hover `videoUrl` missing.
- **Unsupplied / placeholder-only case study fields:**
  - `team` (`"Team details not supplied."` omitted cleanly on `/work/[slug]`): `lsg-track`, `carering`, `koode-ai`, `roadsense`.
  - `process` (`"Process details were not supplied."` omitted cleanly on `/work/[slug]`): `koode-ai`.
  - `outcome` (`"User testing and outcome details were not supplied."` / `"Build outcome and evaluation details were not supplied."`): `koode-ai` (contains valid prefix `"Hacktoberfest 2026 DEV Challenge entry; MIT licence."`), `adaptive-windshield-wiper` (omitted when placeholder-only).
  - `contribution`: `roadsense` (`"B.Tech major project; individual responsibilities not supplied"`) and `adaptive-windshield-wiper` (`"B.Tech mini project; team of three; individual responsibilities not supplied"`).

## 3. "Designer Who Codes" Copy (`CONTENT.designerWhoCodes`)
- `paragraphs`: Currently reuses verbatim `PORTFOLIO_DATA.bio` paragraphs. Supply dedicated copy in `content/content.ts` if desired later.

## 4. Experiments (`/experiments` · `CONTENT.experiments`)
- `CONTENT.experiments`: Empty array (`[]`). Add demos and prototypes (`slug`, `title`, `year`, `summary`, `tags`, `demoUrl`, `sourceUrl`, `coverImage`, `coverAlt`) to populate the experiments grid.

## 5. Timeline Entry IDs & Repeating Bullets (`CONTENT.timeline`)
- `code`: Raw data omits coded IDs (`[E-01]`, `[E-02]`, ...); `CodedTimeline.tsx` auto-generates chronological codes by entry type (`[E-01]`..`[E-03]` for experience, `[ED-01]` for education).
- **Bullets that repeat title and dates (supply outcome/responsibility bullets):**
  - `mulearn-district-lead` (`District Lead`, `Nov 2024 – Jan 2026`): bullet `"District Lead, Nov 2024 to Jan 2026."`
  - `mulearn-media-lead` (`Media Lead`, `Jan 2025 – Feb 2026`): bullet `"Media Lead, Jan 2025 to Feb 2026."`

## 6. Design Works (`CONTENT.designWorks`)
- `CONTENT.designWorks`: Empty array (`[]`); only external `designPortfolioUrl` (`Works-by-Avanthika` Figma link) is supplied.

## 7. SEO OpenGraph Image (`CONTENT.seo.ogImage`)
- No static `1200×630` `/public/og-image.png` was provided; dynamic Next.js `app/opengraph-image.tsx` (`1200×630`) generates the OG image until a static asset is supplied.
