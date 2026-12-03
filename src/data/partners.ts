import { SHOW_PLACEHOLDERS } from "@/lib/config";
import type { ContentStatus, Media } from "./types";

export interface Client {
  name: string;
  logo?: Media;
  url?: string;
  status: ContentStatus;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organisation: string;
  portrait?: Media;
  status: ContentStatus;
}

/**
 * SAMPLE entries for design review (invented names and quotes). Only entries with status "verified" are ever rendered. While
 * both lists are empty the home page shows an understated completed-work
 * section instead of a logo wall.
 */
export const clients: Client[] = [
  { name: "Northwind (sample)", status: "placeholder" },
  { name: "Helio Retail (sample)", status: "placeholder" },
  { name: "Kestrel Group (sample)", status: "placeholder" },
  { name: "Bluepeak (sample)", status: "placeholder" },
  { name: "Atlas Fin (sample)", status: "placeholder" },
  { name: "Orbit Legal (sample)", status: "placeholder" },
];
export const testimonials: Testimonial[] = [
  {
    quote: "They turned a tangle of spreadsheets into one system our teams actually enjoy using.",
    name: "Sample Name",
    role: "Head of Operations",
    organisation: "Sample Company",
    status: "placeholder",
  },
  {
    quote: "Clear communication, steady delivery and a product that held up from day one.",
    name: "Sample Name",
    role: "Chief Technology Officer",
    organisation: "Sample Company",
    status: "placeholder",
  },
];

const shown = <T extends { status: ContentStatus }>(items: T[]) =>
  items.filter((i) => i.status === "verified" || (SHOW_PLACEHOLDERS && i.status === "placeholder"));
export const verifiedClients = () => shown(clients);
export const verifiedTestimonials = () => shown(testimonials);
