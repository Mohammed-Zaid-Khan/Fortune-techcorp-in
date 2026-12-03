import type { Industry } from "./types";

/**
 * All six industries are shown for the preview. Healthcare, Retail and
 * Manufacturing carry SAMPLE copy (status placeholder): confirm or remove.
 * `supported: false` hides an industry.
 */
export const industries: Industry[] = [
  {
    slug: "enterprise",
    name: "Enterprise & Corporate",
    short: "Connected systems for departments, people and process.",
    description:
      "Large and growing organisations need software that fits how teams actually work together across departments.",
    challenges: [
      "Departments using disconnected tools",
      "Approvals and workflows that live in email",
      "Limited visibility across the organisation",
    ],
    solutions: [
      "Multi-department enterprise applications",
      "Role-based workflows and permissions",
      "Analytics and operational reporting",
    ],
    capabilities: ["enterprise-software-solutions", "custom-software-development", "digital-transformation"],
    visual: { alt: "Enterprise & Corporate", art: "blueprint", status: "placeholder" },
    supported: true,
    status: "draft",
  },
  {
    slug: "finance",
    name: "Finance & Accounting",
    short: "Accounting and financial operations, made clearer.",
    description:
      "Finance teams depend on accurate, auditable systems for accounting, billing and financial operations.",
    challenges: [
      "Manual reconciliation and data entry",
      "Fragmented billing and accounting tools",
      "Slow, error-prone reporting",
    ],
    solutions: [
      "Accounting and billing applications",
      "Automated financial workflows",
      "Clear financial reporting",
    ],
    capabilities: ["custom-software-development", "ai-automation", "web-application-development"],
    visual: { alt: "Finance & Accounting", art: "lattice", status: "placeholder" },
    supported: true,
    status: "draft",
  },
  {
    slug: "legal",
    name: "Legal & Professional Services",
    short: "Technology for legal and professional practice.",
    description:
      "Legal and professional firms manage matters, documents and clients - and benefit from software built around that way of working.",
    challenges: [
      "Matter and document management spread across tools",
      "Time lost to repetitive administration",
      "Client communication without a single record",
    ],
    solutions: [
      "Legal operations software",
      "Workflow automation for routine processes",
      "Client-facing portals",
    ],
    capabilities: ["custom-software-development", "ai-automation", "web-application-development"],
    visual: { alt: "Legal & Professional Services", art: "strata", status: "placeholder" },
    supported: true,
    status: "draft",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    short: "Care teams and patients, better connected.",
    description:
      "Healthcare organisations need dependable software for scheduling, records access and day-to-day coordination.",
    challenges: ["Appointments and records spread across tools", "Heavy manual admin for clinical teams", "Patients unsure where to find information"],
    solutions: ["Scheduling and coordination platforms", "Secure patient and staff portals", "Reporting for operations teams"],
    capabilities: ["enterprise-software-solutions", "web-application-development", "ui-ux-product-design"],
    visual: { alt: "Healthcare", art: "orbit", status: "placeholder" },
    supported: true,
    status: "placeholder",
  },
  {
    slug: "retail",
    name: "Retail & Commerce",
    short: "Commerce experiences that stay fast and clear.",
    description:
      "Retailers need storefronts, inventory and customer tools that work together as the business grows.",
    challenges: ["Stock and sales data that never quite match", "Slow, inconsistent shopping experiences", "Limited insight into customer behaviour"],
    solutions: ["Commerce web and mobile applications", "Inventory and order systems", "Customer analytics and automation"],
    capabilities: ["web-application-development", "mobile-application-development", "ai-automation"],
    visual: { alt: "Retail & Commerce", art: "ribbon", status: "placeholder" },
    supported: true,
    status: "placeholder",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Operations",
    short: "Operations visibility from floor to boardroom.",
    description:
      "Manufacturers need connected systems for planning, production and supply chain.",
    challenges: ["Production data trapped in spreadsheets", "Late visibility of supplier and stock issues", "Manual reporting between sites"],
    solutions: ["Operations command centres", "Supplier and inventory tracking", "Workflow automation and reporting"],
    capabilities: ["enterprise-software-solutions", "custom-software-development", "digital-transformation"],
    visual: { alt: "Manufacturing & Operations", art: "wireframe", status: "placeholder" },
    supported: true,
    status: "placeholder",
  },
];
