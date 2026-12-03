import type {
  ArtDirection,
  CaseStudy,
  IndustrySlug,
  Project,
  WorkCategory,
} from "./types";

export const workCategories: { value: WorkCategory; label: string }[] = [
  { value: "enterprise-software", label: "Enterprise Software" },
  { value: "web-applications", label: "Web Applications" },
  { value: "mobile-applications", label: "Mobile Applications" },
  { value: "ai-automation", label: "AI & Automation" },
  { value: "digital-experiences", label: "Digital Experiences" },
  { value: "ui-ux-design", label: "UI/UX & Design" },
];

/**
 * SAMPLE PROJECTS for design review: invented clients, copy and
 * dashboards. Every entry is status "placeholder", tagged on screen and
 * removed by NEXT_PUBLIC_SHOW_PLACEHOLDERS=false. Replace with real work.
 */
const shot = (file: string, alt: string) => ({
  src: `/media/${file}.webp`,
  alt,
  status: "draft" as const,
  width: 1600,
  height: 1000,
});

interface Seed {
  n: string;
  title: string;
  client: string;
  category: WorkCategory;
  industry: IndustrySlug;
  services: string[];
  layout: Project["layout"];
  related: string[];
  summary: string;
  challenge: string;
  solution: string;
  tech: string[];
}

function make(x: Seed): Project {
  const a = shot(`p${x.n}-a`, `${x.title} dashboard (sample)`);
  const b = shot(`p${x.n}-b`, `${x.title} detail view (sample)`);
  const art: ArtDirection = "blueprint";
  const cs: CaseStudy = {
    overview: x.summary,
    challenge: x.challenge,
    objectives: [
      "Replace disconnected tools with one coherent product",
      "Give teams clear, role-based views of what matters",
      "Ship in stages so the business keeps running throughout",
    ],
    strategy:
      "We started with the workflows people actually follow, mapped the friction, and prioritised the few changes that unlock the most. Each release was small enough to review and safe to roll back.",
    approach:
      "A short discovery, an interactive prototype for early feedback, then iterative builds with weekly demos. Design and engineering worked from one shared component library.",
    solution: x.solution,
    screenshots: [a, b],
    technologies: x.tech,
    outcomes: { items: [], status: "placeholder" },
  };
  void art;
  return {
    slug: `project-${x.n}`,
    title: x.title,
    client: x.client,
    industry: x.industry,
    category: x.category,
    services: x.services,
    summary: x.summary,
    cover: a,
    layout: x.layout,
    caseStudy: cs,
    related: x.related,
    status: "placeholder",
  };
}

export const projects: Project[] = [
  make({
    n: "01", title: "Meridian ERP", client: "Meridian Industries (sample)", category: "enterprise-software",
    industry: "enterprise", services: ["enterprise-software-solutions"], layout: "wide", related: ["project-02", "project-03"],
    summary: "An operations command centre that connects inventory, orders and suppliers for a multi-site business.",
    challenge: "Inventory, orders and supplier data lived in separate systems, so teams reconciled spreadsheets by hand every week.",
    solution: "A single operations platform with live stock, order tracking and supplier scorecards, plus role-based views for planners, buyers and managers.",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
  }),
  make({
    n: "02", title: "Capstone Pay", client: "Capstone Financial (sample)", category: "web-applications",
    industry: "finance", services: ["web-application-development"], layout: "tall", related: ["project-01", "project-04"],
    summary: "A web banking experience focused on clear accounts, transfers and spending insight.",
    challenge: "Customers struggled to see where money was going, and support handled many avoidable queries.",
    solution: "A redesigned account overview, guided transfers and an insights view that explains spending in plain language.",
    tech: ["React", "TypeScript", "REST APIs"],
  }),
  make({
    n: "03", title: "Courier Go", client: "Courier Go Logistics (sample)", category: "mobile-applications",
    industry: "enterprise", services: ["mobile-application-development"], layout: "square", related: ["project-01", "project-05"],
    summary: "A driver app and operations console for planning routes and tracking deliveries.",
    challenge: "Dispatchers re-planned routes by phone, and delays were only visible after customers complained.",
    solution: "A driver app with live routes and proof of delivery, paired with an admin console showing delays as they happen.",
    tech: ["React Native", "Node.js", "Maps API"],
  }),
  make({
    n: "04", title: "Verdict AI", client: "Verdict Legal Tech (sample)", category: "ai-automation",
    industry: "legal", services: ["ai-automation"], layout: "wide", related: ["project-02", "project-06"],
    summary: "Contract review that highlights risky clauses and routes the rest for fast approval.",
    challenge: "Lawyers spent hours on routine contract review, with inconsistent flagging between reviewers.",
    solution: "An assisted review workflow that surfaces clauses by risk, keeps an audit trail and always leaves the decision to a person.",
    tech: ["Python", "LLM APIs", "Next.js"],
  }),
  make({
    n: "05", title: "Atlas Portal", client: "Atlas Group (sample)", category: "digital-experiences",
    industry: "enterprise", services: ["web-application-development"], layout: "tall", related: ["project-03", "project-06"],
    summary: "A customer portal that brings accounts, documents and messages into one calm place.",
    challenge: "Customers emailed for documents and statuses that existed in three different systems.",
    solution: "A secure portal with single sign-on, document access and messaging, built on a shared design system.",
    tech: ["Next.js", "TypeScript", "Auth"],
  }),
  make({
    n: "06", title: "Pulse Design System", client: "Pulse Software (sample)", category: "ui-ux-design",
    industry: "finance", services: ["ui-ux-product-design"], layout: "square", related: ["project-04", "project-05"],
    summary: "A component library and guidelines that keep a growing product family consistent.",
    challenge: "Teams rebuilt the same components differently, slowing delivery and weakening the product experience.",
    solution: "A documented system of tokens, components and patterns, with adoption tracking so drift is visible early.",
    tech: ["Figma", "React", "Storybook"],
  }),
];
