import type { Metadata } from "next";
import { languageAlternates, localizedHref, type Locale } from "./config";

/** Titel, Beschreibung und hreflang-Verweise für eine Unterseite. */
export function pageMetadata(
  lang: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localizedHref(lang, path),
      languages: languageAlternates(path),
    },
  };
}
