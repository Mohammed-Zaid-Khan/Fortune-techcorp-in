export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function isExternalHref(href: string) {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

/**
 * generateStaticParams helper. Cache Components requires at least one
 * result, so an empty list (e.g. placeholders hidden in production)
 * yields a sentinel that the page turns into a 404.
 */
export function staticParams(slugs: string[]) {
  return (slugs.length ? slugs : ["none"]).map((slug) => ({ slug }));
}
