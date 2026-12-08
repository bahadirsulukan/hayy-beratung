"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { CONSENT_EVENT, readConsent, writeConsent, type ConsentValue } from "@/lib/consent";
import type { Dict } from "@/lib/i18n/dictionaries/tr";

export default function CookieConsent({
  lang,
  t,
}: {
  lang: Locale;
  t: Dict["cookies"];
}) {
  // Erst im Browser entscheiden. Beim Prerender ist unbekannt, ob der
  // Besucher schon gewählt hat, deshalb wird zunächst nichts gerendert.
  const [decided, setDecided] = useState<ConsentValue | null | "unknown">("unknown");

  useEffect(() => {
    setDecided(readConsent());
    const onChange = (e: Event) => setDecided((e as CustomEvent<ConsentValue>).detail);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (decided === "unknown" || decided !== null) return null;

  const choose = (v: ConsentValue) => () => writeConsent(v);

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t.title}
      className="fixed inset-x-0 bottom-0 z-60 border-t border-ink/10 bg-white/95 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-5 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
        <div className="lg:flex-1">
          <h2 className="text-[14px] font-semibold text-ink">{t.title}</h2>
          <p className="mt-1.5 max-w-[78ch] text-[13.5px] leading-relaxed text-muted">
            {t.text}{" "}
            <Link
              href={localizedHref(lang, ROUTES.privacy)}
              className="font-medium text-hayy-blue underline underline-offset-2"
            >
              {t.more}
            </Link>
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={choose("essential")}
            className="rounded-full border border-ink/20 px-6 py-3 text-[14px] font-semibold whitespace-nowrap text-ink/80 transition-colors hover:border-ink/40 hover:text-ink"
          >
            {t.essential}
          </button>
          <button
            type="button"
            onClick={choose("all")}
            className="rounded-full bg-hayy-blue px-6 py-3 text-[14px] font-semibold whitespace-nowrap text-cream transition-colors hover:bg-hayy-blue-deep"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
