import type { ContentStatus } from "./types";

export interface Stat {
  id: string;
  label: string;
  /** Count-up number. */
  value?: number;
  suffix?: string;
  statement: string;
  status: ContentStatus;
}

/**
 * SAMPLE FIGURES for design review. Every entry except "ventures" has
 * status "placeholder": it renders a "Sample figure" tag and is removed
 * automatically when NEXT_PUBLIC_SHOW_PLACEHOLDERS=false (the section then
 * shows only verified entries). Replace each value and set "verified".
 */
export const stats: Stat[] = [
  {
    id: "experience",
    label: "Years of experience",
    value: 12,
    suffix: "+",
    statement: "Engineering-led work, from the first idea to launch.",
    status: "placeholder",
  },
  {
    id: "projects",
    label: "Projects delivered",
    value: 150,
    suffix: "+",
    statement: "Software, platforms and digital experiences.",
    status: "placeholder",
  },
  {
    id: "ventures",
    label: "Ventures developed",
    value: 2,
    statement: "Independent technology ventures: StratoOne and Zobay.",
    status: "draft",
  },
  {
    id: "industries",
    label: "Industries served",
    value: 8,
    statement: "Enterprise, finance, legal and more.",
    status: "placeholder",
  },
];
