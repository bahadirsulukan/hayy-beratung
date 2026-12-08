"use client";

import { useRef, useState } from "react";
import { CalendarPlus } from "@phosphor-icons/react";
import type { ServiceId } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries/tr";
import RequestForm from "@/components/RequestForm";
import BookingForm from "./BookingForm";

/**
 * Kalender plus Ausweichweg. Wer sonntags möchte oder keine passende
 * Uhrzeit findet, hinterlässt hier einen Wunschtermin, statt die Seite
 * ergebnislos zu verlassen.
 */
export default function BookingSection({
  lang,
  t,
  forms,
  dayNotes,
  services,
  privacyHref,
}: {
  lang: Locale;
  t: Dict["booking"];
  forms: Dict["forms"];
  dayNotes: Dict["pages"]["contact"]["dayNote"];
  services: { id: ServiceId; title: string }[];
  privacyHref: string;
}) {
  const [open, setOpen] = useState(false);
  const inquiryRef = useRef<HTMLDivElement>(null);

  const reveal = () => {
    setOpen(true);
    // Erst nach dem Aufklappen scrollen, sonst zeigt der Browser auf die
    // alte, noch geschlossene Position.
    requestAnimationFrame(() => {
      inquiryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <>
      <BookingForm
        lang={lang}
        t={t}
        dayNotes={dayNotes}
        services={services}
        privacyHref={privacyHref}
        onNoSlots={reveal}
      />

      <div ref={inquiryRef} className="mt-6 scroll-mt-28">
        {open ? (
          <RequestForm
            kind="availability"
            lang={lang}
            t={forms}
            privacyHref={privacyHref}
            labels={{
              heading: t.inquiry.heading,
              intro: t.inquiry.text,
              messageLabel: t.inquiry.wishLabel,
              messagePlaceholder: t.inquiry.wishPlaceholder,
              submit: t.inquiry.submit,
              successTitle: t.inquiry.successTitle,
              successText: t.inquiry.successText,
            }}
          />
        ) : (
          <div className="rounded-3xl border border-ink/10 bg-warm-sand/50 p-6 lg:p-7">
            <h2 className="flex items-center gap-2.5 text-[15px] font-semibold text-ink">
              <CalendarPlus size={19} weight="light" className="text-hayy-blue" aria-hidden />
              {t.inquiry.heading}
            </h2>
            <p className="mt-2 max-w-[62ch] text-[14.5px] leading-relaxed text-muted">
              {t.inquiry.text}
            </p>
            <button
              type="button"
              onClick={reveal}
              className="mt-5 rounded-full border border-hayy-blue/40 px-6 py-3 text-[14.5px] font-semibold text-hayy-blue transition-colors hover:bg-hayy-blue hover:text-cream"
            >
              {t.inquiry.cta}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
