// Nur in Server Components verwenden, damit nicht alle drei Wörterbücher
// im Browser-Bundle landen. Client-Komponenten bekommen ihre Texte per Props.

import type { Locale } from "./config";
import { tr, type Dict } from "./dictionaries/tr";
import { de } from "./dictionaries/de";
import { en } from "./dictionaries/en";

const DICTIONARIES: Record<Locale, Dict> = { tr, de, en };

export function getDictionary(lang: Locale): Dict {
  return DICTIONARIES[lang];
}

export type { Dict };
