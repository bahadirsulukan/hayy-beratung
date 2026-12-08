"use client";

import { useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { DATE_TAGS, type Locale } from "@/lib/i18n/config";

/** Wie weit im Voraus gebucht werden kann. */
const MAX_DAYS_AHEAD = 90;

function toIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Monatskalender, Woche beginnt am Montag. Wählbar sind nur Tage ab morgen,
 * innerhalb von MAX_DAYS_AHEAD und an Wochentagen, an denen der gewählte Ort
 * geöffnet hat. Alles andere bleibt sichtbar, aber blass und gesperrt, damit
 * die Woche als Woche lesbar bleibt.
 */
export default function MonthCalendar({
  lang,
  openWeekdays,
  value,
  onChange,
  labels,
}: {
  lang: Locale;
  /** 0 = Sonntag … 6 = Samstag, wie Date.getDay(). */
  openWeekdays: number[];
  value: string | null;
  onChange: (iso: string) => void;
  labels: { prev: string; next: string };
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const first = new Date(today);
  first.setDate(first.getDate() + 1);
  const last = new Date(today);
  last.setDate(last.getDate() + MAX_DAYS_AHEAD);

  // Startmonat: der des gewählten Tags, sonst der des ersten buchbaren Tags.
  const start = value ? new Date(`${value}T00:00:00`) : first;
  const [month, setMonth] = useState({ y: start.getFullYear(), m: start.getMonth() });

  const monthIndex = (y: number, m: number) => y * 12 + m;
  const canPrev = monthIndex(month.y, month.m) > monthIndex(first.getFullYear(), first.getMonth());
  const canNext = monthIndex(month.y, month.m) < monthIndex(last.getFullYear(), last.getMonth());
  const shift = (delta: number) =>
    setMonth(({ y, m }) => {
      const d = new Date(y, m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const tag = DATE_TAGS[lang];
  const title = new Date(month.y, month.m, 1).toLocaleDateString(tag, {
    month: "long",
    year: "numeric",
  });
  // Wochentagsnamen Mo–So aus einer bekannten Woche (2024-01-01 war ein Montag).
  const weekdayNames = Array.from({ length: 7 }, (_, i) =>
    new Date(2024, 0, 1 + i).toLocaleDateString(tag, { weekday: "short" }).replace(".", ""),
  );

  const daysInMonth = new Date(month.y, month.m + 1, 0).getDate();
  const leading = (new Date(month.y, month.m, 1).getDay() + 6) % 7; // Montag = 0
  const cells: (Date | null)[] = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.y, month.m, i + 1)),
  ];

  const navBtn =
    "flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-warm-sand disabled:pointer-events-none disabled:opacity-25";

  return (
    <div className="w-full max-w-[360px] rounded-2xl border border-ink/10 p-4">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} disabled={!canPrev} aria-label={labels.prev} className={navBtn}>
          <CaretLeft size={16} weight="bold" aria-hidden />
        </button>
        <p className="text-[15px] font-semibold text-ink capitalize" aria-live="polite">
          {title}
        </p>
        <button type="button" onClick={() => shift(1)} disabled={!canNext} aria-label={labels.next} className={navBtn}>
          <CaretRight size={16} weight="bold" aria-hidden />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 text-center text-[11.5px] font-medium tracking-wide text-muted uppercase">
        {weekdayNames.map((w) => (
          <span key={w} className="py-1.5">
            {w}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const iso = toIso(d);
          const selectable = d >= first && d <= last && openWeekdays.includes(d.getDay());
          const selected = iso === value;
          const isToday = d.getTime() === today.getTime();
          return (
            <span key={iso} className="flex justify-center">
              <button
                type="button"
                disabled={!selectable}
                onClick={() => onChange(iso)}
                aria-pressed={selected}
                aria-label={d.toLocaleDateString(tag, { weekday: "long", day: "numeric", month: "long" })}
                className={`relative flex h-10 w-10 items-center justify-center rounded-full text-[14.5px] transition-colors ${
                  selected
                    ? "bg-hayy-blue font-semibold text-cream"
                    : selectable
                      ? "font-medium text-ink hover:bg-sky-mist"
                      : "text-ink/25"
                }`}
              >
                {d.getDate()}
                {/* Buchbare Tage bekommen einen kleinen Punkt, heute einen Ring. */}
                {selectable && !selected && (
                  <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-hayy-blue/50" aria-hidden />
                )}
                {isToday && !selected && (
                  <span className="absolute inset-0.5 rounded-full ring-1 ring-ink/15" aria-hidden />
                )}
              </button>
            </span>
          );
        })}
      </div>
    </div>
  );
}
