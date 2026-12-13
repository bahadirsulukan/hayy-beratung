"use client";

import { useState, useTransition } from "react";
import { CheckCircle, CircleNotch, Info } from "@phosphor-icons/react";
import { BRAND } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries/tr";
import { makeRequestSchema, type RequestKind } from "@/lib/requests";
import { createRequest } from "@/lib/actions/requests";

export type RequestLabels = {
  heading: string;
  intro?: string;
  messageLabel: string;
  messagePlaceholder?: string;
  /** Kleiner Hinweis direkt unter dem Nachrichtenfeld. */
  messageHint?: string;
  submit: string;
  successTitle: string;
  successText: string;
};

/**
 * Ein Formular für drei Fälle: Wunschtermin, Seminaranfrage und
 * allgemeine Nachricht. Die Felder unterscheiden sich nur darin, ob
 * Einrichtung und Teilnehmerzahl gefragt werden und ob Telefon Pflicht ist.
 */
export default function RequestForm({
  kind,
  lang,
  t,
  labels,
  privacyHref,
  whatsapp = BRAND.whatsapp,
  className = "",
}: {
  kind: RequestKind;
  lang: Locale;
  t: Dict["forms"];
  labels: RequestLabels;
  privacyHref: string;
  whatsapp?: string;
  className?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    participants: "",
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  const isSeminar = kind === "seminar";
  const phoneRequired = kind !== "contact";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setErrors({});

    const payload = {
      kind,
      locale: lang,
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: form.message,
      organization: isSeminar ? form.organization : "",
      participants: isSeminar ? form.participants : "",
      consent,
    };

    const check = makeRequestSchema(kind, t.errors).safeParse(payload);
    if (!check.success) {
      setErrors(check.error.flatten().fieldErrors as Record<string, string[]>);
      return;
    }

    startTransition(async () => {
      const res = await createRequest(payload);
      if (res.ok) {
        setDone(true);
      } else {
        setFormError(res.error);
        if (res.fieldErrors) setErrors(res.fieldErrors);
      }
    });
  }

  if (done) {
    return (
      <div className={`rounded-3xl border border-ink/10 bg-white p-8 text-center ${className}`}>
        <CheckCircle size={44} weight="light" className="mx-auto text-sage" aria-hidden />
        <h2 className="display mt-4 text-2xl text-ink">{labels.successTitle}</h2>
        <p className="mx-auto mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-muted">
          {labels.successText}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className={`rounded-3xl border border-ink/10 bg-white p-6 lg:p-8 ${className}`}
    >
      <h2 className="display text-2xl text-ink">{labels.heading}</h2>
      {labels.intro && <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{labels.intro}</p>}

      <div className="mt-6 flex flex-col gap-5">
        {isSeminar && (
          <Field
            id="organization"
            label={t.seminar.organization}
            value={form.organization}
            onChange={(v) => setForm({ ...form, organization: v })}
            errors={errors.organization}
            autoComplete="organization"
          />
        )}

        <Field
          id="name"
          label={t.name}
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          errors={errors.name}
          autoComplete="name"
        />
        <Field
          id="email"
          label={t.email}
          type="email"
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          errors={errors.email}
          autoComplete="email"
        />
        <Field
          id="phone"
          label={phoneRequired ? t.phone : `${t.phone} ${t.optional}`}
          type="tel"
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
          errors={errors.phone}
          autoComplete="tel"
        />

        {isSeminar && (
          <Field
            id="participants"
            label={`${t.seminar.participants} ${t.optional}`}
            value={form.participants}
            onChange={(v) => setForm({ ...form, participants: v })}
            errors={errors.participants}
          />
        )}

        <div>
          <label htmlFor="message" className="block text-[14px] font-medium text-ink">
            {labels.messageLabel}
          </label>
          <textarea
            id="message"
            rows={4}
            value={form.message}
            placeholder={labels.messagePlaceholder}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`mt-2 w-full rounded-2xl border bg-cream px-4 py-3 text-[15px] text-ink placeholder:text-muted focus:ring-2 focus:ring-hayy-blue/25 focus:outline-none ${
              errors.message ? "border-error" : "border-ink/15 focus:border-hayy-blue"
            }`}
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-[13.5px] text-error">
              {errors.message[0]}
            </p>
          )}
          {labels.messageHint && (
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{labels.messageHint}</p>
          )}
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
          <span>
            {formError}{" "}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-hayy-blue underline underline-offset-2"
            >
              WhatsApp
            </a>
          </span>
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-8 flex items-center gap-2 rounded-full bg-hayy-blue px-7 py-3.5 text-[14.5px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep disabled:opacity-60"
      >
        {pending && <CircleNotch size={16} className="animate-spin" aria-hidden />}
        {pending ? t.sending : labels.submit}
      </button>
    </form>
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
