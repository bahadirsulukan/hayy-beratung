"use client";

import Link from "next/link";
import {
  Baby,
  Briefcase,
  CalendarBlank,
  Clock,
  Leaf,
  MapPin,
  Monitor,
  Person,
  ShieldCheck,
  Spiral,
  UsersFour,
} from "@phosphor-icons/react";
import { LOCATION_BY_KEY, PRICING, SERVICES, mapDirectionsUrl, type ServiceId } from "@/lib/content";
import { formatDate, planFor } from "@/lib/booking";
import { fill, type Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries/tr";
import { useBookingSelection } from "./BookingSelection";

const ICONS = {
  couple: UsersFour,
  child: Baby,
  briefcase: Briefcase,
  leaf: Leaf,
  person: Person,
  spiral: Spiral,
} as const;

/**
 * Infokarte neben dem Formular: zeigt live, was gerade gewählt ist.
 * Bis ein Beratungsbereich gewählt ist, bleibt sie leer, statt Vorgaben
 * anzuzeigen, die der Besucher noch gar nicht getroffen hat.
 */
export default function BookingSummary({
  lang,
  t,
  dayNotes,
  terms,
  termsHref,
  privacy,
  services,
}: {
  lang: Locale;
  t: Dict["booking"];
  dayNotes: Dict["pages"]["contact"]["dayNote"];
  terms: string;
  termsHref: string;
  privacy: string;
  services: { id: ServiceId; title: string }[];
}) {
  const { selection } = useBookingSelection();
  const { service, minutes, format, date, time } = selection;
  const s = t.summary;
  const price = PRICING.find((p) => p.id === planFor(minutes, format))?.price;

  return (
    <div className="p-7">
      <h2 className="text-[13px] font-semibold tracking-wide text-ink">{s.heading}</h2>

      {/* aria-live: Screenreader hören die neue Auswahl, ohne die Karte zu suchen. */}
      <div aria-live="polite">
        {!service ? (
          <div className="mt-4">
            <p className="text-[14.5px] leading-relaxed text-muted">{s.empty}</p>
            {/* Platzhalterzeilen deuten an, was hier gleich erscheint. */}
            <div className="mt-5 flex flex-col gap-3" aria-hidden>
              {[Clock, MapPin, CalendarBlank].map((Icon, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-2xl border border-dashed border-ink/12 px-4 py-3"
                >
                  <Icon size={18} className="shrink-0 text-ink/25" />
                  <span className="h-2 flex-1 rounded-full bg-ink/6" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-4 flex flex-col divide-y divide-ink/8">
            <ServiceRow
              id={service}
              label={s.service}
              title={services.find((x) => x.id === service)?.title ?? service}
            />
            <div className="flex items-start gap-3 py-4">
              <Clock size={18} className="mt-0.5 shrink-0 text-hayy-blue" aria-hidden />
              <div className="min-w-0 flex-1">
                <span className="sr-only">{s.type}</span>
                <div className="text-[15px] font-semibold text-ink">{t.lengthOptions[minutes]}</div>
                <div className="text-[13.5px] text-muted">{fill(t.minutes, { n: String(minutes) })}</div>
              </div>
              <div className="text-right">
                <span className="sr-only">{s.price}</span>
                <div className="display text-[28px] leading-none text-hayy-blue">{price}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 py-4">
              {format === "online" ? (
                <Monitor size={18} className="mt-0.5 shrink-0 text-hayy-blue" aria-hidden />
              ) : (
                <MapPin size={18} className="mt-0.5 shrink-0 text-hayy-blue" aria-hidden />
              )}
              <div className="text-[14.5px] leading-relaxed text-ink/75">
                <span className="sr-only">{s.place}</span>
                {format === "online" ? (
                  <div>
                    <span className="font-medium text-ink">{s.online}</span>
                    <span className="mt-1 block text-[13px] text-ink/70">{s.onlineNote}</span>
                  </div>
                ) : (
                  <div>
                    <span className="font-medium text-ink">{LOCATION_BY_KEY[format].city}</span>
                    <span className="block">
                      {LOCATION_BY_KEY[format].street}, {LOCATION_BY_KEY[format].zip}
                    </span>
                    <span className="block text-[13px] text-ink/70">{LOCATION_BY_KEY[format].building[lang]}</span>
                    <span className="mt-1 block text-[13px] text-ink/70">{dayNotes[format]}</span>
                    <a
                      href={mapDirectionsUrl(LOCATION_BY_KEY[format].mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-block text-[13.5px] font-semibold text-hayy-blue hover:text-hayy-blue-deep"
                    >
                      {s.directions}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4">
              <CalendarBlank size={18} className="mt-0.5 shrink-0 text-hayy-blue" aria-hidden />
              <div className="text-[14.5px] leading-relaxed">
                <span className="sr-only">{s.date}</span>
                {date ? (
                  <div className="font-medium text-ink">
                    {formatDate(date, lang)}
                    {time && (
                      <span className="block font-normal text-ink/75">
                        {time} – {endTime(time, minutes)}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="text-muted">{s.pickDate}</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <Link
        href={termsHref}
        className="mt-6 inline-block text-[14.5px] font-semibold text-hayy-blue transition-colors hover:text-hayy-blue-deep"
      >
        {terms}
      </Link>

      <p className="mt-6 flex items-start gap-2.5 border-t border-ink/10 pt-6 text-[13.5px] leading-relaxed text-muted">
        <ShieldCheck size={17} className="mt-0.5 shrink-0 text-sage" aria-hidden />
        {privacy}
      </p>
    </div>
  );
}

/** Gewählter Bereich, hervorgehoben oben in der Karte. */
function ServiceRow({ id, label, title }: { id: ServiceId; label: string; title: string }) {
  const Icon = ICONS[SERVICES.find((x) => x.id === id)?.icon ?? "person"];
  return (
    <div className="pb-4">
      <div className="flex items-center gap-3.5 rounded-2xl bg-sky-mist/60 p-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-hayy-blue">
          <Icon size={22} weight="light" aria-hidden />
        </span>
        <div className="min-w-0">
          <div className="text-[12px] font-semibold tracking-wide text-hayy-blue">{label}</div>
          <div className="display text-[19px] leading-snug text-ink">{title}</div>
        </div>
      </div>
    </div>
  );
}

/** "10:00" + 75 Minuten -> "11:15" */
function endTime(start: string, minutes: number): string {
  const [h, m] = start.split(":").map(Number);
  const total = h * 60 + m + minutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}
