import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { locales, localePath } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({ url: new URL(localePath(locale, path), siteUrl).href })),
  );
}
