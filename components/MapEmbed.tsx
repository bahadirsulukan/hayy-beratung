"use client";

import { useEffect, useState } from "react";
import { MapTrifold } from "@phosphor-icons/react";
import { mapEmbedUrl } from "@/lib/content";
import { CONSENT_EVENT, readConsent, writeConsent, type ConsentValue } from "@/lib/consent";
import type { Dict } from "@/lib/i18n/dictionaries/tr";

/**
 * Zwei-Klick-Lösung: Google Maps wird erst nach Einwilligung geladen.
 * Vorher geht kein Request an Google, also wird auch keine IP übertragen.
 */
export default function MapEmbed({
  query,
  title,
  lang,
  t,
  className = "",
}: {
  query: string;
  title: string;
  lang: string;
  t: Dict["cookies"];
  className?: string;
}) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(readConsent() === "all");
    const onChange = (e: Event) =>
      setAllowed((e as CustomEvent<ConsentValue>).detail === "all");
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (allowed) {
    return (
      <iframe
        src={mapEmbedUrl(query, lang)}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className={`h-full w-full border-0 ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-start justify-center gap-3 bg-warm-sand/70 p-6 ${className}`}
    >
      <MapTrifold size={26} weight="light" className="text-hayy-blue" aria-hidden />
      <p className="text-[14px] font-semibold text-ink">{t.mapBlockedTitle}</p>
      <p className="max-w-[46ch] text-[13px] leading-relaxed text-muted">{t.mapBlockedText}</p>
      <button
        type="button"
        onClick={() => writeConsent("all")}
        className="mt-1 rounded-full bg-hayy-blue px-5 py-2.5 text-[13.5px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep"
      >
        {t.mapBlockedCta}
      </button>
    </div>
  );
}
