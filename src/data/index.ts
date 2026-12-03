import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { industries as allIndustries } from "./industries";
import { insights as allInsights } from "./insights";
import { projects as allProjects } from "./work";
import type { ContentStatus, Field, ExternalLink } from "./types";

export * from "./types";
export * from "./site";
export { ventures, getVenture } from "./ventures";
export { capabilities, processStages, services, getService } from "./services";
export { workCategories } from "./work";
export { insightCategories } from "./insights";
export { stats } from "./impact";
export { verifiedClients, verifiedTestimonials } from "./partners";

import { services as allServices } from "./services";
import { workCategories as allWorkCategories } from "./work";

export const industryName = (slug: string) =>
  allIndustries.find((i) => i.slug === slug)?.name ?? slug;
export const serviceTitle = (slug: string) =>
  allServices.find((s) => s.slug === slug)?.title ?? slug;
export const categoryLabel = (value: string) =>
  allWorkCategories.find((c) => c.value === value)?.label ?? value;

/** Entities visible in the current build (placeholders filtered in production). */
const visible = <T extends { status: ContentStatus }>(items: T[]) =>
  SHOW_PLACEHOLDERS ? items : items.filter((i) => i.status !== "placeholder");

export const getProjects = () => visible(allProjects);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

export const getInsights = () => visible(allInsights);
export const getInsight = (slug: string) => getInsights().find((i) => i.slug === slug);

/** Only industries backed by real work/capability (see industries.ts). */
export const getIndustries = () => allIndustries.filter((i) => i.supported);
export const getIndustry = (slug: string) => getIndustries().find((i) => i.slug === slug);

/** Value of a field if verified (or sample content while placeholders are shown). */
export const liveValue = (f?: Field) =>
  f?.status === "verified" || (f?.status === "placeholder" && SHOW_PLACEHOLDERS) ? f.value : undefined;
/** URL of an external link only if verified and non-empty. */
export const liveUrl = (l?: ExternalLink) =>
  l && l.url && (l.status === "verified" || (l.status === "placeholder" && SHOW_PLACEHOLDERS))
    ? l.url
    : undefined;
