import fs from "fs";
import path from "path";
import data from "./posts.json";

/**
 * Blogartikel, übernommen von der alten WordPress-Seite (2024/2025).
 * Inhalt liegt als bereinigtes HTML vor (nur p, h2, h3, ul, ol, li,
 * blockquote, strong, em, a, br) und ist auf Türkisch.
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
};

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

const POSTS: BlogPost[] = (data as Omit<BlogPost, "topic" | "image">[])
  .map((p) => ({ ...p, topic: TOPICS[p.slug] ?? "ruh", image: coverFor(p.slug) }))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPosts(): BlogPost[] {
  return POSTS;
}

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/** Bis zu `count` weitere Artikel, bevorzugt aus demselben Thema. */
export function relatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const others = POSTS.filter((p) => p.slug !== post.slug);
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
