export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];

/** Every visible string carries both languages, so TypeScript flags a missing translation. */
export type Localized = Record<Locale, string>;

/** English lives at "/", Indonesian under "/id". Paths may carry a hash, e.g. "/#projects". */
export function localePath(locale: Locale, path: string = "/") {
  if (locale === "en") return path;
  return path === "/" || path.startsWith("/#") ? `/id${path.slice(1)}` : `/id${path}`;
}
