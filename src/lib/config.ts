/**
 * Build/runtime flags (all NEXT_PUBLIC_ so they work in client components).
 * See .env.example.
 */

/**
 * true  (default): placeholder content is shown, clearly tagged, so nothing
 *                  is silently invented while the site is being finished.
 * false (production): placeholder *entities* (projects, articles, contact
 *                  fields…) are filtered out and tags are hidden, so
 *                  nothing unverified can be published by accident.
 */
export const SHOW_PLACEHOLDERS =
  process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "false";

/** Search-engine indexing stays off until the owner opts in at launch. */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

/**
 * Contact-form integration point. Until an endpoint is configured the form
 * validates but reports honestly that submission is not connected - it never
 * fakes a success state. (Implemented in Phase 4.)
 */
export const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact";
/** True while the built-in preview endpoint (logs only, sends nothing) is in use. */
export const CONTACT_IS_PREVIEW = CONTACT_ENDPOINT === "/api/contact";
