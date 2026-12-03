import type { ExternalLink, Field, NavItem, SocialLink } from "./types";

export const company = {
  name: "Fortune Techcorp",
  group: "The Fortune Group",
  /** Eyebrow copy, exactly as specified in the brief. */
  eyebrow: "A THE FORTUNE GROUP COMPANY",
  statement:
    "The technology and digital solutions company of The Fortune Group, building intelligent products, engineering digital experiences and creating technology-driven businesses.",
} as const;

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Ventures", href: "/ventures" },
  { label: "Our Work", href: "/work" },
  { label: "Insights", href: "/insights" },
];

export const primaryCta: NavItem = { label: "Start a Project", href: "/contact" };

/**
 * Contact details - NOTHING here is verified yet. Fill `value` and flip
 * `status` to "verified"; until then the UI shows a clearly marked
 * placeholder (or nothing, when NEXT_PUBLIC_SHOW_PLACEHOLDERS=false).
 */
export const contact: { email: Field; phone: Field; address: Field } = {
  email: { value: "hello@fortunetechcorp.example", status: "placeholder" },
  phone: { value: "+00 000 000 0000", status: "placeholder" },
  address: { value: "Sample Street, Sample City, Country", status: "placeholder" },
};

/** Social profiles - add only verified URLs. Unverified entries never render as links. */
export const social: SocialLink[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/", status: "placeholder" },
  { label: "X", url: "https://x.com/", status: "placeholder" },
  { label: "Instagram", url: "https://www.instagram.com/", status: "placeholder" },
];

/** The Fortune Group website (supplied). */
export const fortuneGroup: { website: ExternalLink; logo?: string } = {
  website: { url: "https://fortunegroup.in/", label: "Explore The Fortune Group", status: "verified" },
};

/** Footer link groups. */
export const footerGroups = {
  company: [
    { label: "About", href: "/about" },
    { label: "Our Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
};
