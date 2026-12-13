"use client";

import { useState } from "react";
import { Check } from "@phosphor-icons/react";

export type PriceVariant = {
  id: string;
  /** Beschriftung im Umschalter, z. B. "75 dk" */
  label: string;
  title: string;
  duration: string;
  price: string;
  items: string[];
};

/**
 * Preiskarte. Mit mehr als einer Variante erscheint ein Umschalter, und
 * Dauer, Preis und Leistungen wechseln innerhalb derselben Karte.
 */
export default function PriceCard({
  variants,
  featured = false,
  badge,
  toggleLabel,
}: {
  variants: PriceVariant[];
  featured?: boolean;
  badge?: string;
  toggleLabel?: string;
}) {
  const [active, setActive] = useState(0);
  const v = variants[active];

  return (
    <div
      className={`relative flex h-full flex-col rounded-3xl bg-white p-7 lg:p-8 ${
        featured ? "border-2 border-hayy-blue" : "border border-ink/8"
      }`}
    >
      {featured && badge && (
        <span className="absolute -top-3 left-7 rounded-full bg-hayy-blue px-3.5 py-1 text-[11.5px] font-semibold tracking-wide text-cream">
          {badge}
        </span>
      )}

      {/* Titel der ersten Variante gilt für die ganze Karte, z. B. "İlk Görüşme". */}
      <h2 className="display text-[22px] text-ink">{variants[0].title}</h2>

      {variants.length > 1 ? (
        <div
          role="radiogroup"
          aria-label={toggleLabel}
          className="mt-3 inline-flex self-start rounded-full bg-sky-mist/60 p-1"
        >
          {variants.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-colors ${
                i === active ? "bg-hayy-blue text-cream" : "text-hayy-blue-deep hover:bg-white/70"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-1.5 text-[14.5px] text-muted">{v.duration}</p>
      )}

      {/* aria-live, damit Screenreader den neuen Preis nach dem Umschalten vorlesen. */}
      <p aria-live="polite" className="display mt-5 text-[42px] leading-none text-hayy-blue">
        {v.price}
      </p>

      {v.items.length > 0 && (
        <ul className="mt-7 flex flex-col gap-3">
          {v.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <Check size={17} weight="bold" className="mt-1 shrink-0 text-sage" aria-hidden />
              <span className="text-[14.5px] leading-relaxed text-ink/75">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
