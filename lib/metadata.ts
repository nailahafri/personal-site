import type { Metadata } from "next";
import { profile } from "@/content/profile";
import type { Project } from "@/content/projects";
import { ui } from "@/content/ui";
import { localePath, type Locale } from "./i18n";
import { siteUrl } from "./site";

function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = localePath(locale, path);
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: profile.name }],
    alternates: {
      canonical: url,
      languages: { en: path, id: localePath("id", path), "x-default": path },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: profile.name,
      locale: locale === "en" ? "en_US" : "id_ID",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: profile.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const homeMetadata = (locale: Locale) =>
  pageMetadata(locale, "/", ui.meta.title[locale], ui.meta.description[locale]);

export const projectMetadata = (locale: Locale, project: Project) =>
  pageMetadata(
    locale,
    `/projects/${project.slug}`,
    `${project.name}, ${profile.name}`,
    project.summary[locale],
  );
