import fs from "fs";
import type { Locale } from "@/lib/i18n/config";
import path from "path";
import data from "./posts.json";
import de from "./posts.de.json";
import en from "./posts.en.json";

/**
 * Blogartikel, übernommen von der alten WordPress-Seite (2024/2025).
 * Inhalt liegt als bereinigtes HTML vor (nur p, h2, h3, ul, ol, li,
 * blockquote, strong, em, a, br) und ist auf Türkisch. Deutsche und
 * englische Fassungen liegen in posts.de.json / posts.en.json; Artikel
 * fremder Autoren (Gedichte, Zitate) bleiben nur auf Türkisch.
 */
export type BlogTopic = "ruh" | "iliski" | "ergen" | "kisilik" | "anlam";

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  minutes: number;
  html: string;
  topic: BlogTopic;
  /** Titelbild unter public/images/blog/<slug>.webp, falls vorhanden. */
  image: string | null;
  /** Sprache des Inhalts: die Seitensprache oder "tr" als Rückfall. */
  lang: Locale;
};

type Translation = { title: string; excerpt: string; html: string };
const TRANSLATIONS: Record<string, Record<string, Translation>> = { de, en };

const TOPICS: Record<string, BlogTopic> = {
  "narsistin-tepkisi": "ruh",
  "narsisizm-nedir": "ruh",
  "kaygi-bozuklugu": "ruh",
  "eyvah-panik-atak": "ruh",
  "burn-out-nedir": "ruh",
  "bagimliliklar-nedenleri-ve-belirtileri": "ruh",
  "depresyondan-kurtulmanin-15-yolu": "ruh",
  enneagram: "kisilik",
  "mutlu-bir-evlilik-icin-10-ipucu": "iliski",
  "evlilikte-gorulen-sorunlar": "iliski",
  "evlilik-terapisi": "iliski",
  "gocmen-ailelerin-uyum-sorunlari": "iliski",
  "her-gencin-problemi-ergenlik": "ergen",
  "nedir-bu-ergenlik": "ergen",
  "ergenlikte-yasanan-sorunlar": "ergen",
  "bir-sansim-daha-olsaydi": "anlam",
  "hayatimi-yeniden-yasayabilseydim-eger": "anlam",
  "zaman-mi-iyilestirir-yaptiklarimiz-mi": "anlam",
  "iyiligin-iyilestirici-gucu": "anlam",
  "hasenat-ve-salihat": "anlam",
  "iyilik-kalir": "anlam",
};

export const BLOG_TOPICS: BlogTopic[] = ["ruh", "iliski", "ergen", "kisilik", "anlam"];

function coverFor(slug: string): string | null {
  for (const ext of ["webp", "jpg", "png"]) {
    const file = path.join(process.cwd(), "public", "images", "blog", `${slug}.${ext}`);
    if (fs.existsSync(file)) return `/images/blog/${slug}.${ext}`;
  }
  return null;
}

const POSTS: BlogPost[] = (data as Omit<BlogPost, "topic" | "image" | "lang">[])
  .map((p) => ({ ...p, topic: TOPICS[p.slug] ?? "ruh", image: coverFor(p.slug), lang: "tr" as Locale }))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

function readingMinutes(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function localize(post: BlogPost, lang: Locale): BlogPost | null {
  if (lang === "tr") return post;
  const t = TRANSLATIONS[lang]?.[post.slug];
  if (!t) return null;
  return { ...post, ...t, minutes: readingMinutes(t.html), lang };
}

/** Alle Slugs (für statische Pfade), unabhängig von der Sprache. */
export function allSlugs(): string[] {
  return POSTS.map((p) => p.slug);
}

/** Artikel in der Seitensprache; ohne Übersetzung erscheinen sie dort nicht. */
export function getPosts(lang: Locale): BlogPost[] {
  return POSTS.map((p) => localize(p, lang)).filter((p): p is BlogPost => p !== null);
}

/** Ein Artikel in der Seitensprache, sonst die türkische Fassung. */
export function getPost(slug: string, lang: Locale): BlogPost | undefined {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return undefined;
  return localize(post, lang) ?? post;
}

/** Bis zu `count` weitere Artikel, bevorzugt aus demselben Thema. */
export function relatedPosts(post: BlogPost, lang: Locale, count = 3): BlogPost[] {
  const others = getPosts(lang).filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.topic === post.topic);
  const rest = others.filter((p) => p.topic !== post.topic);
  return [...same, ...rest].slice(0, count);
}

export function formatDate(date: string, lang: string): string {
  const locale = lang === "tr" ? "tr-TR" : lang === "de" ? "de-DE" : "en-GB";
  return new Date(`${date}T12:00:00`).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
