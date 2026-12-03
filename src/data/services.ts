import type { Capability, ProcessStage, Service } from "./types";

/** The six homepage capabilities - copy is verbatim from the brief. */
export const capabilities: Capability[] = [
  {
    id: "software-engineering",
    index: "01",
    title: "Software Engineering",
    description:
      "Custom software development, enterprise applications, backend architecture and scalable systems.",
    art: "structure",
    href: "/services/custom-software-development",
  },
  {
    id: "digital-product-development",
    index: "02",
    title: "Digital Product Development",
    description:
      "Web applications, mobile applications, SaaS platforms and digital products.",
    art: "lattice",
    href: "/services/web-application-development",
  },
  {
    id: "ai-intelligent-systems",
    index: "03",
    title: "AI & Intelligent Systems",
    description:
      "AI integration, business automation, intelligent workflows and applied AI solutions.",
    art: "signal",
    href: "/services/ai-automation",
  },
  {
    id: "ui-ux-product-design",
    index: "04",
    title: "UI/UX & Product Design",
    description:
      "Product strategy, research, UX architecture, design systems and user interfaces.",
    art: "strata",
    href: "/services/ui-ux-product-design",
  },
  {
    id: "digital-experiences",
    index: "05",
    title: "Digital Experiences",
    description:
      "Corporate websites, digital platforms, portals and interactive web experiences.",
    art: "ribbon",
    href: "/services/web-application-development",
  },
  {
    id: "technology-consulting",
    index: "06",
    title: "Technology Consulting",
    description:
      "Digital transformation, technology planning, architecture and implementation guidance.",
    art: "orbit",
    href: "/services/technology-consulting",
  },
];

/** The four process stages - verbatim from the brief. */
export const processStages: ProcessStage[] = [
  {
    index: "01",
    title: "Discover",
    description:
      "Understand the business, identify challenges and define objectives.",
    art: "mesh",
  },
  {
    index: "02",
    title: "Strategize & Design",
    description:
      "Develop the solution architecture and create the right experience.",
    art: "blueprint",
  },
  {
    index: "03",
    title: "Engineer & Build",
    description: "Develop, integrate, test and refine the solution.",
    art: "wireframe",
  },
  {
    index: "04",
    title: "Launch & Evolve",
    description:
      "Deploy, monitor, optimize and support long-term growth.",
    art: "horizon",
  },
];

/**
 * Service detail pages. Intro/problems/deliverables are DRAFT copy
 * derived from the brief - review before launch. `technologies` are SAMPLE
 * lists (status placeholder) for preview: confirm before launch.
 */
export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    short: "Software built around how your business actually works.",
    intro:
      "We design and engineer bespoke software where off-the-shelf tools fall short - from internal systems to customer-facing products.",
    problems: [
      "Off-the-shelf tools that don't fit your processes",
      "Manual work spread across disconnected systems",
      "Legacy software that is hard to change or extend",
    ],
    deliverables: [
      "Requirements and solution architecture",
      "Production-ready application code",
      "Integrations with existing systems",
      "Documentation and handover",
    ],
    technologies: { items: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "REST & GraphQL"], status: "placeholder" },
    relatedProjects: [],
    visual: { alt: "Custom software development", art: "structure", status: "placeholder" },
    status: "draft",
  },
  {
    slug: "enterprise-software-solutions",
    title: "Enterprise Software Solutions",
    short: "Connected systems for departments, people and process.",
    intro:
      "We build enterprise applications that bring departments onto shared workflows, with role-based access and a scalable architecture.",
    problems: [
      "Departments working in isolated tools",
      "Unclear ownership and approval workflows",
      "Systems that don't scale with the organisation",
    ],
    deliverables: [
      "Multi-department application design",
      "Role-based workflows and permissions",
      "Reporting and analytics foundations",
      "Rollout and support planning",
    ],
    technologies: { items: ["Next.js", "Node.js", "PostgreSQL", "Redis", "SSO / OAuth"], status: "placeholder" },
    relatedProjects: [],
    visual: { alt: "Enterprise software solutions", art: "blueprint", status: "placeholder" },
    status: "draft",
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    short: "Fast, accessible web products and digital experiences.",
    intro:
      "From SaaS platforms and portals to corporate websites, we build web applications that are fast, accessible and easy to evolve.",
    problems: [
      "Slow or hard-to-maintain web platforms",
      "Websites that don't reflect the quality of the business",
      "Portals that frustrate users instead of helping them",
    ],
    deliverables: [
      "Responsive web applications and portals",
      "Design-system-driven front ends",
      "Performance and accessibility work",
      "Deployment and monitoring setup",
    ],
    technologies: { items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Playwright"], status: "placeholder" },
    relatedProjects: [],
    visual: { alt: "Web application development", art: "lattice", status: "placeholder" },
    status: "draft",
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    short: "Mobile products designed for real-world use.",
    intro:
      "We design and build mobile applications that extend your product or operations to people on the move.",
    problems: [
      "No mobile presence for a web-first product",
      "Field teams relying on manual or paper processes",
      "Mobile experiences that feel bolted on",
    ],
    deliverables: [
      "Mobile UX and interface design",
      "Application development and testing",
      "Backend and API integration",
      "Release and store-submission support",
    ],
    technologies: { items: ["React Native", "TypeScript", "Swift", "Kotlin", "Firebase"], status: "placeholder" },
    relatedProjects: [],
    visual: { alt: "Mobile application development", art: "ribbon", status: "placeholder" },
    status: "draft",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    short: "Applied AI and workflow automation that does real work.",
    intro:
      "We integrate AI and automation into real business processes - focused on practical results rather than novelty.",
    problems: [
      "Repetitive manual tasks consuming skilled time",
      "Data that exists but isn't used to make decisions",
      "Uncertainty about where AI genuinely helps",
    ],
    deliverables: [
      "Opportunity assessment and use-case selection",
      "AI integration and intelligent workflows",
      "Automation of repeatable processes",
      "Monitoring and iteration plan",
    ],
    technologies: { items: ["Python", "LLM APIs", "Vector search", "Workflow engines", "Observability"], status: "placeholder" },
    relatedProjects: [],
    visual: { alt: "AI and automation", art: "signal", status: "placeholder" },
    status: "draft",
  },
  {
    slug: "ui-ux-product-design",
    title: "UI/UX & Product Design",
    short: "Product strategy, UX architecture and design systems.",
    intro:
      "We shape products from strategy through interface - research, UX architecture, design systems and polished user interfaces.",
    problems: [
      "Products that are powerful but hard to use",
      "Inconsistent interfaces across a growing product",
      "Unclear product direction before development starts",
    ],
    deliverables: [
      "Product strategy and UX research",
      "Information architecture and flows",
      "Design systems and component libraries",
      "High-fidelity interface design and prototypes",
    ],
    technologies: { items: ["Figma", "Design tokens", "Storybook", "Prototyping", "Usability testing"], status: "placeholder" },
    relatedProjects: [],
    visual: { alt: "UI/UX and product design", art: "strata", status: "placeholder" },
    status: "draft",
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    short: "Modernising how your organisation operates.",
    intro:
      "We help organisations move from fragmented, manual operations to connected digital ways of working - step by step.",
    problems: [
      "Processes that depend on spreadsheets and email",
      "No clear roadmap for modernisation",
      "Past technology projects that stalled",
    ],
    deliverables: [
      "Current-state assessment",
      "Prioritised transformation roadmap",
      "Phased implementation",
      "Change and adoption support",
    ],
    technologies: { items: ["Process mapping", "API integration", "Cloud platforms", "Data pipelines", "Analytics"], status: "placeholder" },
    relatedProjects: [],
    visual: { alt: "Digital transformation", art: "mesh", status: "placeholder" },
    status: "draft",
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    short: "Architecture, planning and implementation guidance.",
    intro:
      "Independent technology guidance - from architecture decisions to implementation planning - grounded in how products are actually built.",
    problems: [
      "Unclear technology choices and trade-offs",
      "Architecture that won't support growth",
      "Needing senior engineering input without a full team",
    ],
    deliverables: [
      "Architecture review and recommendations",
      "Technology planning and roadmaps",
      "Implementation guidance",
      "Engineering team support",
    ],
    technologies: { items: ["Architecture reviews", "Cloud strategy", "Security reviews", "Roadmapping", "Vendor assessment"], status: "placeholder" },
    relatedProjects: [],
    visual: { alt: "Technology consulting", art: "orbit", status: "placeholder" },
    status: "draft",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
