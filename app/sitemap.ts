import type { MetadataRoute } from "next";
import { ROUTES, SITE_ORIGIN } from "@/lib/content";
import { getPosts } from "@/lib/blog";
import { LOCALES, localizedHref, type Locale } from "@/lib/i18n/config";

/**
 * Sitemap für Suchmaschinen unter /sitemap.xml. Jede Seite steht in jeder
 * Sprache drin, mit Verweisen auf die anderen Sprachfassungen (hreflang).
 * Impressum, Datenschutz und Zahlung fehlen bewusst: sie sind noindex.
 */
const PAGES = [
  ROUTES.home,
  ROUTES.services,
  ROUTES.process,
  ROUTES.about,
  ROUTES.blog,
  ROUTES.contact,
  ROUTES.pricing,
  ROUTES.booking,
  ROUTES.seminars,
];

const url = (lang: Locale, path: string) => `${SITE_ORIGIN}${localizedHref(lang, path)}`;

/** hreflang-Verweise; x-default zeigt auf die türkische Fassung. */
function languages(path: string, langs: readonly Locale[]) {
  return {
    ...Object.fromEntries(langs.map((l) => [l, url(l, path)])),
    "x-default": url("tr", path),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: url(lang, path),
      changeFrequency: "monthly" as const,
      priority: path === ROUTES.home ? 1 : path === ROUTES.booking ? 0.9 : 0.7,
      alternates: { languages: languages(path, LOCALES) },
    })),
  );

  // Artikel nur in den Sprachen, in denen es sie wirklich gibt. Seiten ohne
  // Übersetzung zeigen den türkischen Text und verweisen kanonisch auf /tr.
  const translatedIn = new Map<string, Locale[]>();
  for (const lang of LOCALES) {
    for (const p of getPosts(lang)) translatedIn.set(p.slug, [...(translatedIn.get(p.slug) ?? []), lang]);
  }
  const posts = getPosts("tr").flatMap((post) => {
    const path = `${ROUTES.blog}/${post.slug}`;
    const langs = translatedIn.get(post.slug) ?? ["tr"];
    return langs.map((lang) => ({
      url: url(lang, path),
      lastModified: new Date(`${post.date}T12:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: { languages: languages(path, langs) },
    }));
  });

  return [...pages, ...posts];
}
