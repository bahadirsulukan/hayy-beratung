import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

/** Sprachsegment aus den Route-Params lesen, unbekannte Sprachen ergeben 404. */
export async function getLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return lang;
}
