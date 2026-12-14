"use client";

import { useTransition } from "react";
import {
  WhatsappLogo,
  Phone,
  EnvelopeSimple,
  CircleNotch,
  CreditCard,
  UsersFour,
  Baby,
  Briefcase,
  Leaf,
  Person,
  Spiral,
} from "@phosphor-icons/react";
import { SERVICES } from "@/lib/content";
import { FORMAT_LABELS } from "@/lib/booking";
import {
  confirmationText,
  formatWhen,
  rejectionText,
  paymentText,
  appointmentAmount,
  waLink,
  STATUS_LABELS,
  type Appointment,
} from "@/lib/admin";
import { setAppointmentStatus } from "./actions";

const SERVICE_ICONS = {
  couple: UsersFour,
  child: Baby,
  briefcase: Briefcase,
  leaf: Leaf,
  person: Person,
  spiral: Spiral,
} as const;

const STATUS_STYLE: Record<Appointment["status"], string> = {
  pending: "bg-warm-sand text-ink/70",
  confirmed: "bg-sage/30 text-ink/80",
  rejected: "bg-error/10 text-error",
  cancelled: "bg-ink/8 text-ink/50",
};

export default function AppointmentCard({
  appointment: a,
  serviceTitle,
  origin,
}: {
  appointment: Appointment;
  serviceTitle: string;
  /** Adresse der Website, auf der das Admin-Panel gerade läuft. */
  origin: string;
}) {
  const [pending, startTransition] = useTransition();
  const ServiceIcon = SERVICE_ICONS[SERVICES.find((s) => s.id === a.service_type)?.icon ?? "person"];

  const update = (status: Appointment["status"]) => () =>
    startTransition(async () => {
      await setAppointmentStatus(a.id, status);
    });

  return (
    <article className="rounded-3xl border border-ink/10 bg-white p-5 lg:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[16.5px] font-semibold text-ink">{a.client_name}</h3>
          <p className="mt-1 text-[14px] text-muted">
            {formatWhen(a.requested_date, a.requested_time, a.locale)}
          </p>
          {/* Gewünschter Bereich: auf einen Blick, nicht erst in der Liste darunter. */}
          <p className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-sky-mist/70 py-1.5 pr-3.5 pl-2.5 text-[13.5px] font-semibold text-hayy-blue">
            <ServiceIcon size={17} weight="light" aria-hidden />
            {serviceTitle}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-[12px] font-semibold ${STATUS_STYLE[a.status]}`}
        >
          {STATUS_LABELS[a.status]}
        </span>
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-1.5 text-[14px] sm:grid-cols-2">
        <div className="flex gap-2">
          <dt className="text-muted">Yer:</dt>
          <dd className="text-ink/80">{FORMAT_LABELS[a.session_format]}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-muted">Süre:</dt>
          <dd className="text-ink/80">
            {a.session_minutes ?? 50} dk{(a.session_minutes ?? 50) > 50 ? " · İlk görüşme" : ""}
          </dd>
        </div>
      </dl>

      {a.notes && (
        <p className="mt-3 rounded-2xl bg-warm-sand/60 p-3.5 text-[14px] leading-relaxed text-ink/75">
          {a.notes}
        </p>
      )}

      {/* Direkte Kanäle. WhatsApp öffnet mit vorbereitetem Text, damit die
          Bestätigung vom Handy aus ein Tippen ist. */}
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
        <a
          href={waLink(a.phone, confirmationText(a))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-hayy-blue hover:text-hayy-blue-deep"
        >
          <WhatsappLogo size={16} aria-hidden />
          WhatsApp: onay gönder
        </a>
        <a
          href={waLink(a.phone, rejectionText(a))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
        >
          <WhatsappLogo size={16} aria-hidden />
          Yeni gün öner
        </a>
        {/* Nach der Sitzung: Zahlungslink mit Betrag laut Gesprächsart. */}
        {a.status === "confirmed" && (
          <a
            href={waLink(a.phone, paymentText(a, origin))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-hayy-blue hover:text-hayy-blue-deep"
          >
            <CreditCard size={16} aria-hidden />
            Ödeme linki gönder ({appointmentAmount(a)} €)
          </a>
        )}
        <a
          href={`tel:${a.phone.replace(/\s/g, "")}`}
          className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
        >
          <Phone size={16} aria-hidden />
          {a.phone}
        </a>
        <a
          href={`mailto:${a.email}`}
          className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
        >
          <EnvelopeSimple size={16} aria-hidden />
          {a.email}
        </a>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-ink/10 pt-4">
        {pending && <CircleNotch size={16} className="animate-spin text-muted" aria-hidden />}

        {a.status !== "confirmed" && (
          <button
            type="button"
            onClick={update("confirmed")}
            disabled={pending}
            className="rounded-full bg-hayy-blue px-5 py-2.5 text-[14px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep disabled:opacity-50"
          >
            Onayla
          </button>
        )}
        {a.status !== "rejected" && (
          <button
            type="button"
            onClick={update("rejected")}
            disabled={pending}
            className="rounded-full border border-ink/20 px-5 py-2.5 text-[14px] font-semibold text-ink/75 transition-colors hover:border-ink/40 disabled:opacity-50"
          >
            Reddet
          </button>
        )}
        {a.status !== "cancelled" && (
          <button
            type="button"
            onClick={update("cancelled")}
            disabled={pending}
            className="rounded-full border border-ink/20 px-5 py-2.5 text-[14px] font-semibold text-ink/75 transition-colors hover:border-ink/40 disabled:opacity-50"
          >
            İptal
          </button>
        )}
      </div>
    </article>
  );
}
