"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import type { BlogPost, BlogTopic } from "@/lib/blog";
import BlogCover from "./BlogCover";

type Labels = {
  all: string;
  readingTime: string;
  readMore: string;
  topics: Record<BlogTopic, string>;
};

export default function BlogList({
  posts,
  topics,
  dates,
  basePath,
  labels,
}: {
  posts: BlogPost[];
  topics: BlogTopic[];
  /** Vorformatierte Datumsangaben, Schlüssel ist der Slug. */
  dates: Record<string, string>;
  basePath: string;
  labels: Labels;
}) {
  const [topic, setTopic] = useState<BlogTopic | "all">("all");
  const visible = topic === "all" ? posts : posts.filter((p) => p.topic === topic);
  const [featured, ...rest] = visible;
  const minutes = (n: number) => labels.readingTime.replace("{n}", String(n));

  const chips: (BlogTopic | "all")[] = ["all", ...topics];

  return (
    <>
      <div role="group" aria-label={labels.all} className="flex flex-wrap gap-2">
        {chips.map((c) => {
          const active = c === topic;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setTopic(c)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${
                active
                  ? "border-hayy-blue bg-hayy-blue text-cream"
                  : "border-ink/15 text-ink/70 hover:border-hayy-blue/50 hover:text-hayy-blue"
              }`}
            >
              {c === "all" ? labels.all : labels.topics[c]}
            </button>
          );
        })}
      </div>

      {featured && (
        <Link
          href={`${basePath}/${featured.slug}`}
          className="group mt-10 grid overflow-hidden rounded-3xl bg-white ring-1 ring-ink/8 transition-shadow hover:shadow-[0_20px_50px_-30px_rgb(43_52_64/0.35)] md:grid-cols-[1.15fr_1fr]"
        >
          <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[340px]">
            <BlogCover image={featured.image} topic={featured.topic} sizes="(min-width: 768px) 55vw, 100vw" priority />
          </div>
          <div className="flex flex-col justify-center p-7 lg:p-10">
            <Meta topic={labels.topics[featured.topic]} date={dates[featured.slug]} minutes={minutes(featured.minutes)} />
            <h2 className="display mt-4 text-3xl text-ink transition-colors group-hover:text-hayy-blue lg:text-[38px]">
              {featured.title}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">{featured.excerpt}</p>
            <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-hayy-blue">
              {labels.readMore}
              <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      )}

      {rest.length > 0 && (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link
                href={`${basePath}/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/8 transition-shadow hover:shadow-[0_20px_50px_-30px_rgb(43_52_64/0.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <BlogCover image={p.image} topic={p.topic} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <Meta topic={labels.topics[p.topic]} date={dates[p.slug]} minutes={minutes(p.minutes)} />
                  <h3 className="display mt-3 text-[23px] leading-snug text-ink transition-colors group-hover:text-hayy-blue">
                    {p.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">{p.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Meta({ topic, date, minutes }: { topic: string; date: string; minutes: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-muted">
      <span className="font-semibold tracking-wide text-hayy-blue">{topic}</span>
      <span aria-hidden>·</span>
      <span>{date}</span>
      <span aria-hidden>·</span>
      <span>{minutes}</span>
    </p>
  );
}
