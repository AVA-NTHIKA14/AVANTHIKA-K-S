import type {
  CaseStudy,
  CertificationItem,
  DesignWork,
  EducationItem,
  ExperienceItem,
  ProjectDomain,
  ResumeAsset,
  SkillCategory,
} from "../app/types";
import { PORTFOLIO_DATA } from "../app/data/portfolioData";
import { ROLE_FOCUSES } from "../app/data/roleFocus";

/**
 * Canonical content file for the portfolio.
 *
 * CONTENT RULES:
 * - All copy, project names, dates, links, timeline entries, bios and image paths
 *   originate here.
 * - Existing entries are imported verbatim from `app/data/portfolioData.ts` and
 *   `app/data/roleFocus.ts` without paraphrasing or inventing text.
 * - Any fields required by the extended site structure that were not supplied
 *   are marked `null` / empty arrays with explicit `TODO` notes and logged in
 *   `MISSING_CONTENT.md`.
 */

export interface HeroSceneObject {
  id: string;
  label: string;
  depth: number;
  imageSrc: string | null; // TODO: supply scene illustration asset path
  alt: string | null; // TODO: supply descriptive alt text
  href: string;
}

export interface ExperimentItem {
  slug: string;
  title: string;
  year: string;
  summary: string;
  tags: string[];
  demoUrl?: string;
  sourceUrl?: string;
  coverImage?: string;
  coverAlt?: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface TimelineEntry {
  code: string | null; // TODO: supply coded entry IDs such as "[E-01]"
  kind: "experience" | "education";
  title: string;
  organization: string;
  period: string;
  status?: string;
  bullets: string[];
  tags: string[];
}

export interface PortfolioContent {
  person: {
    name: string;
    roleBadge: string;
    headline: string;
    subHeadline: string;
    bio: string[];
    avatarSrc: string;
    avatarAlt: string;
  };
  cta: {
    primaryLabel: string;
    secondaryLabel: string;
  };
  heroScene: {
    matAsset: string | null; // TODO: supply hero desk/mat illustration asset
    matAlt: string | null; // TODO: supply desk/mat alt text
    objects: HeroSceneObject[];
  };
  character: {
    assetDir: string; // Expected at /public/character/
    riveSrc: string | null; // TODO: provide .riv character file in /public/character/
    lottieSrc: string | null; // TODO: or provide .json Lottie file in /public/character/
    mascotLines?: string[];
  };
  roleFocuses: typeof ROLE_FOCUSES;
  projects: CaseStudy[];
  designerWhoCodes: {
    heading: string;
    paragraphs: string[]; // TODO: provide dedicated "Designer who codes" copy if different from bio
    githubUsername: string;
    githubUrl: string;
  };
  experiments: ExperimentItem[]; // TODO: supply experiment items for /experiments
  photography: PhotoItem[]; // TODO: supply photography items (src, alt, caption, dimensions)
  timeline: TimelineEntry[];
  experience: ExperienceItem[];
  skills: SkillCategory[];
  education: EducationItem[];
  certifications: CertificationItem[];
  designWorks: DesignWork[];
  designPortfolioUrl?: string;
  resumes: ResumeAsset[];
  contact: {
    email: string;
    github: string;
    linkedin: string;
    mulearn: string;
    location: string;
  };
  footer: {
    closingLine: string; // Verbatim structure from Footer.tsx
  };
  seo: {
    siteUrl: string;
    ogImage: string | null; // TODO: supply static 1200x630 OG image if preferred over generated opengraph-image
    description: string;
  };
}

export const CONTENT: PortfolioContent = {
  person: {
    name: PORTFOLIO_DATA.name,
    roleBadge: "ECE STUDENT, KERALA",
    headline: PORTFOLIO_DATA.headline,
    subHeadline: PORTFOLIO_DATA.subHeadline,
    bio: PORTFOLIO_DATA.bio,
    avatarSrc: "/images/figma/avanthika-portrait.png",
    avatarAlt: "Avanthika K S",
  },
  cta: {
    primaryLabel: "View my work",
    secondaryLabel: "Get in touch",
  },
  heroScene: {
    matAsset: null, // TODO: provide desk/mat scene illustration in /public/images/hero/
    matAlt: null, // TODO: provide desk/mat alt text
    objects: [
      {
        id: "lsg-track",
        label: "LSG Track",
        depth: 0.25,
        imageSrc: "/images/projects/lsg-track/lsg-track-desktop.webp",
        alt: "LSG Track Panchayat selection screen on desktop",
        href: "/work/lsg-track",
      },
      {
        id: "carering",
        label: "Care-Ring",
        depth: 0.45,
        imageSrc: null, // TODO: supply Care-Ring hardware object illustration/photo
        alt: null, // TODO: supply alt text for Care-Ring object
        href: "/work/carering",
      },
      {
        id: "koode-ai",
        label: "Koode AI",
        depth: 0.35,
        imageSrc: null, // TODO: supply Koode AI object illustration/photo
        alt: null, // TODO: supply alt text for Koode AI object
        href: "/work/koode-ai",
      },
      {
        id: "roadsense",
        label: "RoadSense",
        depth: 0.55,
        imageSrc: null, // TODO: supply RoadSense object illustration/photo
        alt: null, // TODO: supply alt text for RoadSense object
        href: "/work/roadsense",
      },
    ],
  },
  character: {
    assetDir: "/character",
    riveSrc: null, // TODO: provide Rive mascot at /public/character/mascot.riv
    lottieSrc: null, // TODO: or Lottie mascot at /public/character/mascot.json
  },
  roleFocuses: ROLE_FOCUSES,
  projects: PORTFOLIO_DATA.projects,
  designerWhoCodes: {
    heading: "Designer who codes",
    // Uses verbatim bio paragraphs from PORTFOLIO_DATA until dedicated copy is supplied.
    // TODO: Replace with dedicated "Designer who codes" paragraphs when supplied.
    paragraphs: PORTFOLIO_DATA.bio,
    githubUsername: "AVA-NTHIKA14",
    githubUrl: PORTFOLIO_DATA.contact.github,
  },
  experiments: [], // TODO: Add experiment entries (slug, title, year, summary, tags, links)
  photography: [], // TODO: Add photography entries (id, src, alt, caption, width, height)
  timeline: [
    ...PORTFOLIO_DATA.experience.map((exp) => ({
      code: null, // TODO: assign coded ID such as "[E-01]"
      kind: "experience" as const,
      title: exp.role,
      organization: exp.company,
      period: exp.period ?? "",
      bullets: exp.description,
      tags: exp.tags,
    })),
    ...PORTFOLIO_DATA.education.map((edu) => ({
      code: null, // TODO: assign coded ID such as "[E-04]"
      kind: "education" as const,
      title: edu.degree,
      organization: edu.institution,
      period: edu.period,
      status: edu.status,
      bullets: edu.cgpa ? [`CGPA: ${edu.cgpa}`] : [],
      tags: edu.status ? [edu.status] : [],
    })),
  ],
  experience: PORTFOLIO_DATA.experience,
  skills: PORTFOLIO_DATA.skills,
  education: PORTFOLIO_DATA.education,
  certifications: PORTFOLIO_DATA.certifications,
  designWorks: PORTFOLIO_DATA.designWorks,
  designPortfolioUrl: PORTFOLIO_DATA.designPortfolioUrl,
  resumes: PORTFOLIO_DATA.resumes,
  contact: {
    ...PORTFOLIO_DATA.contact,
    mulearn: "https://app.mulearn.org/profile/avanthikaks@mulearn",
  },
  footer: {
    closingLine: `Kerala, India · ${PORTFOLIO_DATA.contact.email}`,
  },
  seo: {
    siteUrl: "https://avanthika-k-s.vercel.app",
    ogImage: null, // TODO: provide static /public/og-image.png (1200x630) if desired
    description:
      "Product design and frontend work by Avanthika K S, an ECE student at GEC Palakkad. Explore interface projects, software work and embedded prototypes.",
  },
};

export const DOMAIN_LABELS: Record<ProjectDomain, string> = {
  design: "Product design",
  software: "Software development",
  electronics: "Electronics & embedded",
  research: "Research",
};
