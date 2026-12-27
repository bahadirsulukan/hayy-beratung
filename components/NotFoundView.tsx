"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_LOCALE, hasLocale, localizedHref, type Locale } from "@/lib/i18n/config";
import { ROUTES } from "@/lib/content";

type Texts = { title: string; text: string; home: string; booking: string };

/** 404-Inhalt in der Sprache der aufgerufenen Adresse (/tr/…, /de/…, /en/…). */
export default function NotFoundView({ texts }: { texts: Record<string, Texts> }) {
  const segment = usePathname()?.split("/")[1] ?? "";
  const lang: Locale = hasLocale(segment) ? segment : DEFAULT_LOCALE;
  const t = texts[lang];

  return (
    <section className="flex flex-1 items-center px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-xl text-center">
        <p className="display text-6xl text-hayy-blue/80 lg:text-7xl" aria-hidden>
          404
        </p>
        <h1 className="display mt-5 text-3xl text-ink md:text-4xl">{t.title}</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">{t.text}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={localizedHref(lang, ROUTES.home)}
            className="rounded-full border-[1.5px] border-hayy-blue px-6 py-3 text-[15px] font-medium text-hayy-blue transition-colors hover:bg-hayy-blue hover:text-cream"
          >
            {t.home}
          </Link>
          <Link
            href={localizedHref(lang, ROUTES.booking)}
            className="rounded-full bg-hayy-blue px-6 py-3 text-[15px] font-medium text-cream transition-colors hover:bg-hayy-blue/90"
          >
            {t.booking}
          </Link>
        </div>
      </div>
    </section>
  );
}
