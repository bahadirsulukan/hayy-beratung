"use client";

import { useEffect, useState, useTransition } from "react";
import { CheckCircle, CircleNotch, Info } from "@phosphor-icons/react";
import { BRAND, type ServiceId } from "@/lib/content";
import {
  SESSION_FORMATS,
  FORMAT_LABELS,
  makeBookingSchema,
  formatDate,
  type SessionFormat,
} from "@/lib/booking";
import { DATE_TAGS, fill, type Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries/tr";
import { createBooking, getFreeSlots } from "./actions";

/** Nächste 21 Tage ohne Sonntag. */
function upcomingDays(lang: Locale, count = 21) {
  const out: { iso: string; day: string; weekday: string }[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    out.push({
      iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
      day: String(d.getDate()),
      weekday: d.toLocaleDateString(DATE_TAGS[lang], { weekday: "short" }),
    });
  }
  return out;
}

export default function BookingForm({
  lang,
  t,
  services,
  privacyHref,
}: {
  lang: Locale;
  t: Dict["booking"];
  services: { id: ServiceId; title: string }[];
  privacyHref: string;
}) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<ServiceId | null>(null);
  const [format, setFormat] = useState<SessionFormat>("online");
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const days = upcomingDays(lang);

  // Slots neu laden, sobald Datum oder Ort wechselt.
  useEffect(() => {
    if (!date) return;
    let active = true;
    setSlots(null);
    setTime(null);
    getFreeSlots(date, format).then((s) => {
      if (active) setSlots(s);
    });
    return () => {
      active = false;
    };
  }, [date, format]);

  function submit() {
    setFormError(null);
    setErrors({});
    const payload = {
      locale: lang,
      serviceType: service ?? "",
      sessionFormat: format,
      date: date ?? "",
      time: time ?? "",
      name: form.name,
      email: form.email,
      phone: form.phone,
      notes: form.notes,
      consent,
    };

    const check = makeBookingSchema(t.errors).safeParse(payload);
    if (!check.success) {
      setErrors(check.error.flatten().fieldErrors as Record<string, string[]>);
      return;
    }

    startTransition(async () => {
      const res = await createBooking(payload);
      if (res.ok) {
        setReference(res.reference);
      } else {
        setFormError(res.error);
        if (res.fieldErrors) setErrors(res.fieldErrors);
      }
    });
  }

  if (reference && date && time) {
    return (
      <div className="rounded-3xl border border-ink/10 bg-white p-8 text-center lg:p-12">
        <CheckCircle size={48} weight="light" className="mx-auto text-sage" aria-hidden />
        <h2 className="display mt-5 text-3xl text-ink">{t.successTitle}</h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-[16px] leading-relaxed text-muted">
          {fill(t.successText, { date: formatDate(date, lang), time, format: FORMAT_LABELS[format] })}
        </p>
        <p className="mt-6 text-[14px] text-muted">
          {t.reference} <span className="font-semibold text-ink">{reference}</span>
        </p>
        <a
          href={BRAND.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full border border-ink/20 px-7 py-3.5 text-[15px] font-semibold text-ink/80 transition-colors hover:border-ink/40 hover:text-ink"
        >
          {t.urgent}
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-6 lg:p-10">
      {/* Schrittanzeige */}
      <ol className="flex items-center gap-2 text-[13px]">
        {t.steps.map((label, i) => (
          <li key={label} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold ${
                i <= step ? "bg-hayy-blue text-cream" : "bg-warm-sand text-muted"
              }`}
            >
              {i + 1}
            </span>
            <span className={i === step ? "font-medium text-ink" : "text-muted"}>{label}</span>
            {i < t.steps.length - 1 && <span className="mx-1 h-px w-5 bg-ink/15 sm:w-8" aria-hidden />}
          </li>
        ))}
      </ol>

      <div className="mt-8">
        {step === 0 && (
          <fieldset>
            <legend className="display text-2xl text-ink">{t.serviceLegend}</legend>
            <p className="mt-2 text-[14.5px] text-muted">{t.serviceHint}</p>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setService(s.id);
                    setStep(1);
                  }}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    service === s.id ? "border-hayy-blue bg-primary/10" : "border-ink/12 hover:border-hayy-blue/50"
                  }`}
                >
                  <span className="text-[15px] font-medium text-ink">{s.title}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <div>
            <h2 className="display text-2xl text-ink">{t.whenHeading}</h2>

            <div role="radiogroup" aria-label={t.formatAria} className="mt-5 inline-flex rounded-full bg-warm-sand p-1">
              {SESSION_FORMATS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="radio"
                  aria-checked={format === f}
                  onClick={() => setFormat(f)}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors ${
                    format === f ? "bg-hayy-blue text-cream" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {FORMAT_LABELS[f]}
                </button>
              ))}
            </div>

            <div className="mt-7">
              <h3 className="text-[13px] font-semibold tracking-wide text-ink">{t.day}</h3>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
                {days.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => setDate(d.iso)}
                    aria-pressed={date === d.iso}
                    className={`flex shrink-0 flex-col items-center rounded-2xl border px-4 py-2.5 transition-colors ${
                      date === d.iso
                        ? "border-hayy-blue bg-hayy-blue text-cream"
                        : "border-ink/12 text-ink/75 hover:border-hayy-blue/50"
                    }`}
                  >
                    <span className="text-[11px] uppercase">{d.weekday}</span>
                    <span className="text-[17px] font-semibold">{d.day}</span>
                  </button>
                ))}
              </div>
            </div>

            {date && (
              <div className="mt-7">
                <h3 className="text-[13px] font-semibold tracking-wide text-ink">{t.time}</h3>
                {slots === null ? (
                  <p className="mt-3 flex items-center gap-2 text-[14.5px] text-muted">
                    <CircleNotch size={16} className="animate-spin" aria-hidden />
                    {t.loading}
                  </p>
                ) : slots.length === 0 ? (
                  <p className="mt-3 rounded-2xl bg-warm-sand/70 p-4 text-[14.5px] leading-relaxed text-muted">
                    {t.noSlots}{" "}
                    <a
                      href={BRAND.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-hayy-blue underline underline-offset-2"
                    >
                      {t.noSlotsLink}
                    </a>
                    .
                  </p>
                ) : (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {slots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setTime(s)}
                        aria-pressed={time === s}
                        className={`rounded-full border px-5 py-2.5 text-[14.5px] font-medium transition-colors ${
                          time === s
                            ? "border-hayy-blue bg-hayy-blue text-cream"
                            : "border-ink/12 text-ink/75 hover:border-hayy-blue/50"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="mt-9 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="rounded-full border border-ink/20 px-6 py-3 text-[14.5px] font-semibold text-ink/75 transition-colors hover:border-ink/40"
              >
                {t.back}
              </button>
              <button
                type="button"
                disabled={!date || !time}
                onClick={() => setStep(2)}
                className="rounded-full bg-hayy-blue px-7 py-3 text-[14.5px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t.next}
              </button>
            </div>
          </div>
        )}

        {step === 2 && date && time && (
          <div>
            <h2 className="display text-2xl text-ink">{t.contactHeading}</h2>
            <p className="mt-2 text-[14.5px] text-muted">
              {fill(t.when, { date: formatDate(date, lang), time, format: FORMAT_LABELS[format] })}
            </p>

            <div className="mt-6 flex flex-col gap-5">
              <Field id="name" label={t.name} value={form.name} onChange={(v) => setForm({ ...form, name: v })} errors={errors.name} autoComplete="name" />
              <Field id="email" label={t.email} type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} errors={errors.email} autoComplete="email" />
              <Field id="phone" label={t.phone} type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} errors={errors.phone} autoComplete="tel" />
              <div>
                <label htmlFor="notes" className="block text-[14px] font-medium text-ink">
                  {t.notes} <span className="font-normal text-muted">{t.optional}</span>
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink placeholder:text-muted focus:border-hayy-blue focus:ring-2 focus:ring-hayy-blue/25 focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-hayy-blue"
                />
                <span className="text-[14px] leading-relaxed text-ink/75">
                  {t.consent}{" "}
                  <a href={privacyHref} className="font-semibold text-hayy-blue underline underline-offset-2">
                    {t.privacyLink}
                  </a>
                </span>
              </label>
              {errors.consent && <p className="text-[13.5px] text-error">{errors.consent[0]}</p>}
            </div>

            {formError && (
              <p className="mt-6 flex items-start gap-2.5 rounded-2xl bg-warm-sand p-4 text-[14.5px] leading-relaxed text-ink/80">
                <Info size={18} className="mt-0.5 shrink-0 text-hayy-blue" aria-hidden />
                {formError}
              </p>
            )}

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-full border border-ink/20 px-6 py-3 text-[14.5px] font-semibold text-ink/75 transition-colors hover:border-ink/40"
              >
                {t.back}
              </button>
              <button
                type="button"
                onClick={submit}
                disabled={pending}
                className="flex items-center gap-2 rounded-full bg-hayy-blue px-7 py-3 text-[14.5px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep disabled:opacity-60"
              >
                {pending && <CircleNotch size={16} className="animate-spin" aria-hidden />}
                {t.submit}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  errors,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  errors?: string[];
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={errors ? true : undefined}
        aria-describedby={errors ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-2 w-full rounded-2xl border bg-cream px-4 py-3 text-[15px] text-ink focus:ring-2 focus:ring-hayy-blue/25 focus:outline-none ${
          errors ? "border-error" : "border-ink/15 focus:border-hayy-blue"
        }`}
      />
      {errors && (
        <p id={`${id}-error`} className="mt-1.5 text-[13.5px] text-error">
          {errors[0]}
        </p>
      )}
    </div>
  );
}
