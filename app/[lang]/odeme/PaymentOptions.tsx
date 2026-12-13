"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Bank, Check, Copy, Money, PaypalLogo } from "@phosphor-icons/react";
import { PAYMENT } from "@/lib/content";
import type { Dict } from "@/lib/i18n/dictionaries/tr";

export type AmountOption = { id: string; label: string; amount: number };

const IBAN_COMPACT = PAYMENT.iban.replace(/\s/g, "");
const HAS_BANK = Boolean(PAYMENT.holder && IBAN_COMPACT);
const HAS_PAYPAL_ME = Boolean(PAYMENT.paypalMe);
const HAS_PAYPAL_EMAIL = Boolean(PAYMENT.paypalEmail);

/**
 * GiroCode (EPC-QR, Version 002). Deutsche Banking-Apps lesen daraus
 * Empfänger, IBAN, Betrag und Verwendungszweck. Ohne Betrag bleibt das
 * Feld leer und die Person trägt ihn selbst ein.
 */
function giroCode(amount: number | null, purpose: string): string {
  return [
    "BCD",
    "002",
    "1",
    "SCT",
    PAYMENT.bic,
    PAYMENT.holder.slice(0, 70),
    IBAN_COMPACT,
    amount ? `EUR${amount.toFixed(2)}` : "",
    "",
    "",
    purpose.slice(0, 140),
  ].join("\n");
}

function paypalUrl(amount: number | null): string {
  return `https://paypal.me/${PAYMENT.paypalMe}${amount ? `/${amount}EUR` : ""}`;
}

export default function PaymentOptions({
  t,
  options,
  initialAmount,
  reference,
}: {
  t: Dict["payment"];
  options: AmountOption[];
  /** Betrag aus dem Link (?tutar=180). Hat Vorrang vor der Auswahl. */
  initialAmount: number | null;
  /** Kurzzeichen aus dem Link (?ref=AB12CD34), landet im Verwendungszweck. */
  reference: string | null;
}) {
  const preset = options.find((o) => o.amount === initialAmount)?.id ?? null;
  const [selected, setSelected] = useState<string | null>(preset);
  const amount = options.find((o) => o.id === selected)?.amount ?? initialAmount;
  const purpose = reference ? `${t.purposeDefault} ${reference}` : t.purposeDefault;

  return (
    <div className="flex flex-col gap-6">
      {/* Betrag: aus dem Link vorbelegt, sonst über die Gesprächsart wählbar. */}
      <section className="rounded-3xl border border-ink/10 bg-white p-6 lg:p-8">
        <h2 className="text-[13px] font-semibold tracking-wide text-ink">{t.chooseAmount}</h2>
        <div role="radiogroup" aria-label={t.chooseAmount} className="mt-3 flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={selected === o.id}
              onClick={() => setSelected(o.id)}
              className={`rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${
                selected === o.id
                  ? "border-hayy-blue bg-hayy-blue text-cream"
                  : "border-ink/12 text-ink/75 hover:border-hayy-blue/50"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-ink/10 pt-5">
          <p className="text-[14.5px] text-muted">{t.amount}</p>
          <p aria-live="polite" className="display text-[40px] leading-none text-hayy-blue">
            {amount ? `${amount} €` : "–"}
          </p>
        </div>
        <p className="mt-2 text-[13.5px] text-muted">
          {t.reference}: <span className="font-medium text-ink/80">{purpose}</span>
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* PayPal */}
        <section className="flex flex-col rounded-3xl border border-ink/10 bg-white p-6 lg:p-8">
          <h2 className="flex items-center gap-2.5 display text-[22px] text-ink">
            <PaypalLogo size={22} className="text-hayy-blue" aria-hidden />
            {t.paypal.title}
          </h2>
          {HAS_PAYPAL_ME ? (
            <>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.paypal.text}</p>
              <Qr text={paypalUrl(amount)} label={`${t.paypal.title} QR`} hint={t.qrHint} />
              <a
                href={paypalUrl(amount)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto rounded-full bg-hayy-blue px-6 py-3.5 text-center text-[15px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep"
              >
                {t.paypal.button}
              </a>
            </>
          ) : HAS_PAYPAL_EMAIL ? (
            // Ohne paypal.me-Namen gibt es keinen QR-Code mit Betrag:
            // Zahlung an die E-Mail-Adresse, Betrag steht oben.
            <>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.paypal.emailText}</p>
              <dl className="my-6 flex flex-col gap-2.5 text-[14.5px]">
                <CopyRow label={t.paypal.email} value={PAYMENT.paypalEmail} t={t} />
                {amount && <CopyRow label={t.amount} value={`${amount.toFixed(2).replace(".", ",")} €`} copyValue={amount.toFixed(2)} t={t} />}
              </dl>
              <a
                href="https://www.paypal.com/myaccount/transfer/homepage/pay"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto rounded-full bg-hayy-blue px-6 py-3.5 text-center text-[15px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep"
              >
                {t.paypal.open}
              </a>
            </>
          ) : (
            <p className="mt-2 text-[14.5px] text-muted">{t.notConfigured}</p>
          )}
        </section>

        {/* Überweisung mit GiroCode */}
        <section className="flex flex-col rounded-3xl border border-ink/10 bg-white p-6 lg:p-8">
          <h2 className="flex items-center gap-2.5 display text-[22px] text-ink">
            <Bank size={22} className="text-hayy-blue" aria-hidden />
            {t.bank.title}
          </h2>
          {HAS_BANK ? (
            <>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.bank.text}</p>
              <Qr text={giroCode(amount, purpose)} label={`${t.bank.title} QR`} hint={t.qrHint} />
              <dl className="flex flex-col gap-2.5 text-[14.5px]">
                <CopyRow label={t.bank.holder} value={PAYMENT.holder} t={t} />
                <CopyRow label={t.bank.iban} value={PAYMENT.iban} copyValue={IBAN_COMPACT} t={t} />
                {PAYMENT.bic && <CopyRow label={t.bank.bic} value={PAYMENT.bic} t={t} />}
                {PAYMENT.bank && <CopyRow label={t.bank.bank} value={PAYMENT.bank} t={t} />}
                <CopyRow label={t.reference} value={purpose} t={t} />
              </dl>
            </>
          ) : (
            <p className="mt-2 text-[14.5px] text-muted">{t.notConfigured}</p>
          )}
        </section>
      </div>

      {/* Bar */}
      <section className="flex items-start gap-4 rounded-3xl bg-sky-mist/40 p-6 lg:p-8">
        <Money size={24} className="mt-0.5 shrink-0 text-hayy-blue" aria-hidden />
        <div>
          <h2 className="display text-[22px] text-ink">{t.cash.title}</h2>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{t.cash.text}</p>
        </div>
      </section>
    </div>
  );
}

/** QR-Code als SVG. Wird im Browser erzeugt, weil sich der Betrag ändern kann. */
function Qr({ text, label, hint }: { text: string; label: string; hint: string }) {
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    QRCode.toString(text, {
      type: "svg",
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#1f2a44", light: "#ffffff" },
    }).then((s) => {
      if (active) setSvg(s);
    });
    return () => {
      active = false;
    };
  }, [text]);

  return (
    <figure className="my-6 flex flex-col items-center gap-2">
      <div
        role="img"
        aria-label={label}
        className="h-48 w-48 rounded-2xl border border-ink/10 bg-white p-2 [&>svg]:h-full [&>svg]:w-full"
        // Das SVG stammt aus der qrcode-Bibliothek und enthält nur Pfade.
        dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
      />
      <figcaption className="text-center text-[12.5px] text-muted">{hint}</figcaption>
    </figure>
  );
}

function CopyRow({
  label,
  value,
  copyValue,
  t,
}: {
  label: string;
  value: string;
  copyValue?: string;
  t: Dict["payment"];
}) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(copyValue ?? value);
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  };
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-warm-sand/50 px-4 py-2.5">
      <div className="min-w-0">
        <dt className="text-[12px] text-muted">{label}</dt>
        <dd className="break-all font-medium text-ink">{value}</dd>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`${label}: ${done ? t.bank.copied : t.bank.copy}`}
        className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12.5px] font-semibold text-hayy-blue transition-colors hover:bg-white"
      >
        {done ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
        {done ? t.bank.copied : t.bank.copy}
      </button>
    </div>
  );
}
