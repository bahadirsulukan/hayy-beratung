// Sprach-Konfiguration. Frei von Server-Abhängigkeiten, damit auch
// Client-Komponenten und proxy.ts sie importieren können.

export const LOCALES = ["tr", "de", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "tr";

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const LOCALE_NAMES: Record<Locale, string> = {
  tr: "Türkçe",
  de: "Deutsch",
  en: "English",
};

/** BCP-47-Tags für toLocaleDateString und <html lang>. */
export const DATE_TAGS: Record<Locale, string> = {
  tr: "tr-TR",
  de: "de-DE",
  en: "en-GB",
};

/** "/randevu" -> "/de/randevu", "/" -> "/de" */
export function localizedHref(lang: Locale, path: string): string {
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** hreflang-Alternativen für die Metadaten einer Seite. */
export function languageAlternates(path: string): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((l) => [l, localizedHref(l, path)]),
  ) as Record<Locale, string>;
}

/** Platzhalter wie {date} in Übersetzungen ersetzen. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
