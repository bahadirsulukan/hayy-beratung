"use client";

import { useState } from "react";
import { format, startOfToday } from "date-fns";
import { tr, de, enGB } from "date-fns/locale";
import { CheckCircle, WhatsappLogo } from "@phosphor-icons/react";
import { CalendarScheduler } from "@/components/ui/calendar-scheduler";
import { Toggle } from "@/components/ui/toggle";
import { BRAND } from "@/lib/content";
import { SESSION_FORMATS, FORMAT_LABELS, type SessionFormat } from "@/lib/booking";
import { fill, type Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries/tr";
import { MOCK_TIME_SLOTS, mockBookedSlots } from "@/lib/booking-mock";

const DATE_LOCALES = { tr, de, en: enGB };

/**
 * Kalender ohne Backend: Die Auswahl wird am Ende als vorformulierte
 * WhatsApp-Nachricht übergeben. Ersetzt durch BookingForm, sobald Supabase
 * eingerichtet ist.
 */
export default function MockScheduler({ lang, t }: { lang: Locale; t: Dict["scheduler"] }) {
  const [format_, setFormat] = useState<SessionFormat>("online");
  const [choice, setChoice] = useState<{ date: Date; time: string } | null>(null);
  const dateLocale = DATE_LOCALES[lang];

  if (choice) {
    const dateText = format(choice.date, "d MMMM EEEE", { locale: dateLocale });
    const message = fill(t.message, { date: dateText, time: choice.time, format: FORMAT_LABELS[format_] });

    return (
      <div className="rounded-3xl border border-ink/10 bg-white p-8 text-center lg:p-12">
        <CheckCircle size={48} weight="light" className="mx-auto text-sage" aria-hidden />
        <h2 className="display mt-5 text-3xl text-ink">{t.ready}</h2>
        <p className="mx-auto mt-4 max-w-[44ch] text-[16px] leading-relaxed text-muted">
          <strong className="font-semibold text-ink">
            {dateText}, {choice.time}
          </strong>
          <br />
          {fill(t.session, { format: FORMAT_LABELS[format_] })}
        </p>
        <p className="mx-auto mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-muted">{t.sendNote}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`${BRAND.whatsapp}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full bg-hayy-blue px-7 py-4 text-[15px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep"
          >
            <WhatsappLogo size={20} weight="fill" aria-hidden />
            {t.whatsappConfirm}
          </a>
          <button
            type="button"
            onClick={() => setChoice(null)}
            className="rounded-full border border-ink/20 px-7 py-4 text-[15px] font-semibold text-ink/80 transition-colors hover:border-ink/40 hover:text-ink"
          >
            {t.change}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-ink/10 bg-warm-sand/40 p-5 sm:p-7 lg:p-9">
      <div className="mb-7">
        <p className="text-[13px] font-semibold tracking-wide text-ink">{t.place}</p>
        <div role="group" aria-label={t.place} className="mt-3 inline-flex flex-wrap gap-1 rounded-full bg-white p-1">
          {SESSION_FORMATS.map((f) => (
            <Toggle
              key={f}
              pressed={format_ === f}
              onPressedChange={() => setFormat(f)}
              className="rounded-full px-5 text-ink/70 hover:bg-sky-mist/60 hover:text-ink data-[state=on]:bg-hayy-blue data-[state=on]:text-cream"
            >
              {FORMAT_LABELS[f]}
            </Toggle>
          ))}
        </div>
      </div>

      <CalendarScheduler
        timeSlots={MOCK_TIME_SLOTS}
        bookedSlots={mockBookedSlots}
        disabled={[{ before: startOfToday() }, { dayOfWeek: [0] }]}
        title={t.title}
        confirmLabel={t.confirm}
        dateLocale={dateLocale}
        labels={{ pickDay: t.pickDay, bookedHint: t.bookedHint, booked: t.booked, clear: t.clear }}
        onConfirm={({ date, time }) => {
          if (date && time) setChoice({ date, time });
        }}
      />
    </div>
  );
}
