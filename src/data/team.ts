import { SHOW_PLACEHOLDERS } from "@/lib/config";
import type { ContentStatus, Media } from "./types";

export interface Person {
  name: string;
  role: string;
  bio?: string;
  portrait?: Media;
  status: ContentStatus;
}

/** Empty on purpose: leadership and team appear on /about only once verified people are added here. */
export const team: Person[] = [
  { name: "Sample Name", role: "Chief Executive Officer", bio: "Short biography placeholder.", status: "placeholder" },
  { name: "Sample Name", role: "Chief Technology Officer", bio: "Short biography placeholder.", status: "placeholder" },
  { name: "Sample Name", role: "Head of Design", bio: "Short biography placeholder.", status: "placeholder" },
  { name: "Sample Name", role: "Head of Delivery", bio: "Short biography placeholder.", status: "placeholder" },
];
export const verifiedTeam = () =>
  team.filter((p) => p.status === "verified" || (SHOW_PLACEHOLDERS && p.status === "placeholder"));
