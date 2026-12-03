/**
 * Content model for the whole site.
 *
 * Every piece of content carries a `status`:
 *   verified    supplied/confirmed by Fortune Techcorp - safe to publish
 *   draft       written from the brief, needs owner review before launch
 *   placeholder invented structure only (no real information) - must be
 *               replaced; hidden automatically when
 *               NEXT_PUBLIC_SHOW_PLACEHOLDERS=false
 *
 * Adding a project, venture, article etc. = adding an object to the
 * matching file in src/data. No component changes needed.
 */

export type ContentStatus = "verified" | "draft" | "placeholder";

/** Procedural art directions used by <Visual> until real assets exist. */
export type ArtDirection =
  | "structure" // interconnected geometric structure (brand signature)
  | "blueprint" // structured grid / enterprise
  | "signal" // flowing lines / voice / intelligent
  | "horizon" // open, future-facing
  | "wireframe" // technical wireframe
  | "lattice"
  | "mesh"
  | "orbit"
  | "strata"
  | "ribbon";

export interface Media {
  /** Path under /public or absolute URL. Omit to render the art placeholder. */
  src?: string;
  alt: string;
  status: ContentStatus;
  art?: ArtDirection;
  width?: number;
  height?: number;
  video?: { src: string; poster: string };
}

export interface ExternalLink {
  url: string;
  label?: string;
  status: ContentStatus;
}

/** A single contact/social field that may not be verified yet. */
export interface Field {
  value?: string;
  status: ContentStatus;
}

/* ---------------------------------------------------------------- Ventures */

export interface VentureBrand {
  primary: string;
  secondary: string;
  /** Text colour that sits on `primary`. */
  ink: string;
  /** Art line and highlight colours (used by the procedural placeholder art). */
  line: string;
  hi: string;
  art: ArtDirection;
  /** "placeholder" until the real brand colours are supplied. */
  status: ContentStatus;
}

export interface VentureProduct {
  slug: string;
  name: string;
  summary: string;
  status: ContentStatus;
  website?: ExternalLink;
}

export interface Venture {
  slug: string;
  name: string;
  kind: "venture" | "future";
  category: string;
  description: string;
  cta: string;
  brand: VentureBrand;
  visual: Media;
  logo?: Media;
  /** External website. CTA/links render only when status === "verified". */
  website?: ExternalLink;
  overview?: string[];
  purpose?: string;
  ecosystem?: string;
  products?: VentureProduct[];
  gallery?: Media[];
  status: ContentStatus;
}

/* ---------------------------------------------------------------- Services */

export interface Capability {
  id: string;
  index: string; // "01"
  title: string;
  description: string;
  art: ArtDirection;
  /** Service page this capability leads to. */
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  intro: string;
  problems: string[];
  deliverables: string[];
  /** Left empty until confirmed - we never claim unsupported technologies. */
  technologies: { items: string[]; status: ContentStatus };
  relatedProjects: string[];
  visual: Media;
  status: ContentStatus;
}

export interface ProcessStage {
  index: string;
  title: string;
  description: string;
  art: ArtDirection;
}

/* -------------------------------------------------------------------- Work */

export type WorkCategory =
  | "enterprise-software"
  | "web-applications"
  | "mobile-applications"
  | "ai-automation"
  | "digital-experiences"
  | "ui-ux-design";

export interface CaseStudy {
  overview: string;
  challenge: string;
  objectives: string[];
  strategy: string;
  approach: string;
  solution: string;
  screenshots: Media[];
  technologies: string[];
  /** Only ever populate with verified, attributable outcomes. */
  outcomes: { items: { label: string; value?: string }[]; status: ContentStatus };
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  industry: IndustrySlug;
  category: WorkCategory;
  services: string[]; // Service slugs
  summary: string;
  cover: Media;
  /** Editorial layout hint for the Selected Work section. */
  layout: "wide" | "tall" | "square";
  caseStudy?: CaseStudy;
  /** Slugs of related projects. */
  related?: string[];
  status: ContentStatus;
}

/* -------------------------------------------------------------- Industries */

export type IndustrySlug =
  | "enterprise"
  | "finance"
  | "legal"
  | "healthcare"
  | "retail"
  | "manufacturing";

export interface Industry {
  slug: IndustrySlug;
  name: string;
  short: string;
  description: string;
  challenges: string[];
  solutions: string[];
  capabilities: string[]; // Service slugs
  visual: Media;
  /**
   * Only industries backed by real work or an established capability are
   * shown. Flip to true once confirmed.
   */
  supported: boolean;
  status: ContentStatus;
}

/* ---------------------------------------------------------------- Insights */

export type InsightCategory =
  | "technology"
  | "digital-transformation"
  | "software-engineering"
  | "ai-automation"
  | "product-development"
  | "company-news";

export interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  category: InsightCategory;
  body: string[];
  /** No author/date are ever fabricated - omit until real. */
  author?: string;
  publishedAt?: string;
  related?: string[];
  status: ContentStatus;
}

/* -------------------------------------------------------------------- Site */

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  url: string;
  status: ContentStatus;
}
