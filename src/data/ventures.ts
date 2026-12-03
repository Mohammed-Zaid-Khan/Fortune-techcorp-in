import type { Venture } from "./types";

/**
 * StratoOne and Zobay are independent ventures - never modules or
 * departments of Fortune Techcorp. Each has its own art direction.
 *
 * Brand colours below are TEMPORARY (status: "placeholder"): replace with
 * the real brand tokens when supplied. StratoOne's blue follows its
 * white-and-blue product prototypes; Zobay's is chosen only to stay
 * clearly distinct from StratoOne.
 */
export const ventures: Venture[] = [
  {
    slug: "stratoone",
    name: "StratoOne",
    kind: "venture",
    category: "Enterprise Software Ecosystem",
    description:
      "An integrated enterprise software ecosystem designed to simplify business operations through connected applications and intelligent workflows.",
    cta: "Explore StratoOne",
    brand: {
      primary: "#168bcb",
      secondary: "#0d2538",
      ink: "#ffffff",
      line: "#bce3f7",
      hi: "#ffffff",
      art: "blueprint",
      status: "placeholder",
    },
    visual: { src: "/media/stratoone-overview.webp", alt: "StratoOne operations dashboard (sample data)", status: "draft", width: 1600, height: 1000 },
    logo: { src: "/brand/stratoone.svg", alt: "StratoOne logo (temporary)", status: "placeholder", width: 200, height: 48 },
    gallery: [
      { src: "/media/stratoone-overview.webp", alt: "StratoOne operations overview (sample data)", status: "draft", width: 1600, height: 1000 },
      { src: "/media/stratoone-hrms.webp", alt: "StratoOne people and payroll (sample data)", status: "draft", width: 1600, height: 1000 },
      { src: "/media/stratoone-crm.webp", alt: "StratoOne sales pipeline (sample data)", status: "draft", width: 1600, height: 1000 },
      { src: "/media/stratoone-analytics.webp", alt: "StratoOne analytics (sample data)", status: "draft", width: 1600, height: 1000 },
    ],
    website: { url: "https://example.com/stratoone", label: "Visit StratoOne", status: "placeholder" },
    overview: [
      "StratoOne is a multi-tenancy enterprise software platform: modular department systems, role-based workflows and shared intelligence in one connected environment.",
    ],
    purpose:
      "Give growing organisations one coherent system for running departments, people and processes - instead of a stack of disconnected tools.",
    ecosystem:
      "Department modules (HR, CRM, Finance, Legal) sit alongside shared applications for tasks, scheduling and communication, connected by workflow automation and analytics.",
    products: [
      { slug: "hrms", name: "HRMS", summary: "People operations, HR and payroll.", status: "draft" },
      { slug: "crm", name: "CRM", summary: "Customer relationships and pipeline.", status: "draft" },
      { slug: "finance", name: "Finance", summary: "Accounting and financial operations.", status: "draft" },
      { slug: "legal", name: "Legal", summary: "Legal operations and matter management.", status: "draft" },
    ],
    status: "draft",
  },
  {
    slug: "zobay",
    name: "Zobay",
    kind: "venture",
    category: "Independent Technology Company",
    description:
      "A technology company developing intelligent, business-focused software products across voice automation, finance, legal technology and digital growth.",
    cta: "Explore Zobay",
    brand: {
      primary: "#f28c28",
      secondary: "#24160a",
      ink: "#1e1a17",
      line: "#ffd9b3",
      hi: "#fff7ed",
      art: "signal",
      status: "placeholder",
    },
    visual: { src: "/media/zobay-voice.webp", alt: "Zobay Voice dashboard (sample data)", status: "draft", width: 1600, height: 1000 },
    logo: { src: "/brand/zobay.svg", alt: "Zobay logo (temporary)", status: "placeholder", width: 160, height: 48 },
    gallery: [
      { src: "/media/zobay-voice.webp", alt: "Zobay Voice call dashboard (sample data)", status: "draft", width: 1600, height: 1000 },
      { src: "/media/zobay-ledgers.webp", alt: "Zobay Ledgers financial overview (sample data)", status: "draft", width: 1600, height: 1000 },
      { src: "/media/zobay-legal.webp", alt: "Zobay Legal matter management (sample data)", status: "draft", width: 1600, height: 1000 },
      { src: "/media/zobay-rank.webp", alt: "Zobay Rank search visibility (sample data)", status: "draft", width: 1600, height: 1000 },
    ],
    website: { url: "https://example.com/zobay", label: "Visit Zobay", status: "placeholder" },
    overview: [
      "Zobay is an independent technology company building purpose-built, business-focused products. Each product stands on its own and solves a specific problem.",
    ],
    purpose:
      "Build focused software products - each independent, each aimed at a real business problem - under one technology company.",
    products: [
      { slug: "voice", name: "Zobay Voice", summary: "Voice automation.", status: "draft" },
      { slug: "ledgers", name: "Zobay Ledgers", summary: "Finance and accounting.", status: "draft" },
      { slug: "legal", name: "Zobay Legal", summary: "Legal technology.", status: "draft" },
      { slug: "rank", name: "Zobay Rank", summary: "Digital growth.", status: "draft" },
    ],
    status: "draft",
  },
  {
    slug: "future-ventures",
    name: "Future Ventures",
    kind: "future",
    category: "In development",
    description: "New ideas, products and technology initiatives taking shape.",
    cta: "Discover More",
    brand: {
      primary: "#f7f5ee",
      secondary: "#1e1a17",
      ink: "#1e1a17",
      line: "#1e1a17",
      hi: "#f28c28",
      art: "horizon",
      status: "verified",
    },
    visual: {
      alt: "Future ventures - open horizon",
      art: "horizon",
      status: "placeholder",
    },
    status: "verified",
  },
];

export const getVenture = (slug: string) => ventures.find((v) => v.slug === slug);
