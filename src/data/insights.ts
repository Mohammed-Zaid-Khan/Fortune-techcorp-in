import type { Insight, InsightCategory } from "./types";

export const insightCategories: { value: InsightCategory; label: string }[] = [
  { value: "technology", label: "Technology" },
  { value: "digital-transformation", label: "Digital Transformation" },
  { value: "software-engineering", label: "Software Engineering" },
  { value: "ai-automation", label: "AI & Automation" },
  { value: "product-development", label: "Product Development" },
  { value: "company-news", label: "Company News" },
];

/**
 * SAMPLE ARTICLES for design review (invented copy and dates). Tagged
 * and hidden when NEXT_PUBLIC_SHOW_PLACEHOLDERS=false.
 */
export const insights: Insight[] = [
  {
    slug: "why-enterprise-software-fails-at-adoption",
    title: "Why enterprise software fails at adoption",
    excerpt: "Most rollouts stall on people, not technology. Here is what to design for before the first line of code.",
    category: "digital-transformation",
    body: ["Software rarely fails because it lacks features. It fails because it does not fit the way people already work.", "Start with the three tasks each role repeats daily and make those effortless. Everything else can wait.", "Roll out in small groups, listen closely, and let early users shape the next release."],
    author: "Fortune Techcorp (sample)",
    publishedAt: "2026-01-11",
    related: ["designing-role-based-workflows", "where-ai-actually-helps-in-business-workflows"],
    status: "placeholder",
  },
  {
    slug: "designing-role-based-workflows",
    title: "Designing role-based workflows that stay simple",
    excerpt: "Permissions and approvals get complicated fast. A few principles keep them understandable.",
    category: "software-engineering",
    body: ["Model roles around responsibilities, not job titles, so access changes with the work.", "Make the next action obvious: every screen should say what is waiting for you.", "Keep an audit trail by default. It is easier to hide detail than to add it later."],
    author: "Fortune Techcorp (sample)",
    publishedAt: "2026-02-12",
    related: ["where-ai-actually-helps-in-business-workflows", "from-prototype-to-product"],
    status: "placeholder",
  },
  {
    slug: "where-ai-actually-helps-in-business-workflows",
    title: "Where AI actually helps in business workflows",
    excerpt: "Applied AI works best on narrow, repetitive tasks with a person in the loop.",
    category: "ai-automation",
    body: ["Look for work that is high volume, rule-shaped and tedious: classification, drafting, extraction.", "Keep a human decision at the point of risk, and log every automated action.", "Measure time saved and error rates, not novelty."],
    author: "Fortune Techcorp (sample)",
    publishedAt: "2026-03-13",
    related: ["from-prototype-to-product", "a-practical-guide-to-technology-planning"],
    status: "placeholder",
  },
  {
    slug: "from-prototype-to-product",
    title: "From prototype to product: keeping momentum",
    excerpt: "Interactive prototypes de-risk decisions early. Turning them into products needs a plan.",
    category: "product-development",
    body: ["A prototype answers questions. Decide which ones before you build it.", "Carry the design system, not the throwaway code, into production.", "Release in thin slices so feedback keeps arriving."],
    author: "Fortune Techcorp (sample)",
    publishedAt: "2026-04-14",
    related: ["a-practical-guide-to-technology-planning", "what-we-are-building-next"],
    status: "placeholder",
  },
  {
    slug: "a-practical-guide-to-technology-planning",
    title: "A practical guide to technology planning",
    excerpt: "Good plans are short, specific and revisited often.",
    category: "technology",
    body: ["Write down the business outcome first, then the capabilities needed to reach it.", "Prefer boring, proven foundations and spend novelty where it differentiates you.", "Review the plan every quarter and retire what no longer earns its place."],
    author: "Fortune Techcorp (sample)",
    publishedAt: "2026-05-15",
    related: ["what-we-are-building-next", "why-enterprise-software-fails-at-adoption"],
    status: "placeholder",
  },
  {
    slug: "what-we-are-building-next",
    title: "What we are building next",
    excerpt: "A short note on how we think about new ventures and the products behind them.",
    category: "company-news",
    body: ["We build technology businesses as well as software for others.", "Each venture stands on its own, with its own product, team and roadmap.", "More to share soon."],
    author: "Fortune Techcorp (sample)",
    publishedAt: "2026-06-16",
    related: ["why-enterprise-software-fails-at-adoption", "designing-role-based-workflows"],
    status: "placeholder",
  },
];
