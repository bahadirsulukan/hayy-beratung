import { FORMAT_LABELS, planFor, type SessionFormat, type SessionLength } from "./booking";
import { PRICING } from "./content";

// Stehen hier und nicht in app/admin/actions.ts: eine "use server"-Datei
// darf ausschließlich async Funktionen exportieren.
export const APPOINTMENT_STATUSES = ["pending", "confirmed", "rejected", "cancelled"] as const;
export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export const REQUEST_STATUSES = ["new", "done", "archived"] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

/** Rückgabe des Login-Formulars für useActionState. */
export type ActionState = { error?: string } | undefined;

export type Appointment = {
  id: string;
  client_name: string;
  email: string;
  phone: string;
  service_type: string;
  session_format: SessionFormat;
  /** 50, 75 oder 100. Ältere Termine ohne Angabe gelten als 50. */
  session_minutes?: number | null;
  requested_date: string;
  requested_time: string;
  status: "pending" | "confirmed" | "rejected" | "cancelled";
  notes: string | null;
  locale: string;
  created_at: string;
};

export type ClientRequest = {
  id: string;
  kind: "availability" | "seminar" | "contact";
  name: string;
  email: string;
  phone: string | null;
  organization: string | null;
  participants: string | null;
  message: string;
  status: "new" | "done" | "archived";
  locale: string;
  created_at: string;
};

/**
 * Telefonnummer in ein wa.me-Format bringen.
 * Eine führende 0 wird als deutsche Vorwahl gelesen, weil die Klientel
 * hier lebt. Nummern mit + oder 00 bleiben unverändert.
 */
export function waLink(phone: string, text: string): string {
  let n = phone.replace(/[^\d+]/g, "");
  if (n.startsWith("+")) n = n.slice(1);
  else if (n.startsWith("00")) n = n.slice(2);
  else if (n.startsWith("0")) n = `49${n.slice(1)}`;
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}

const DATE_TAG: Record<string, string> = { tr: "tr-TR", de: "de-DE", en: "en-GB" };

export function formatWhen(date: string, time: string, locale = "tr"): string {
  const d = new Date(`${date}T00:00:00`).toLocaleDateString(DATE_TAG[locale] ?? "tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return `${d}, ${time.slice(0, 5)}`;
}

/** Bestätigungstext, den Serdar Külçür per WhatsApp abschickt. */
export function confirmationText(a: Appointment): string {
  const when = formatWhen(a.requested_date, a.requested_time, a.locale);
  const where = FORMAT_LABELS[a.session_format];
  if (a.locale === "de") {
    return `Hallo ${a.client_name}, Ihr Termin am ${when} (${where}) ist bestätigt. Herzliche Grüße, HAYY Beratung`;
  }
  if (a.locale === "en") {
    return `Hello ${a.client_name}, your appointment on ${when} (${where}) is confirmed. Best regards, HAYY Beratung`;
  }
  return `Merhaba ${a.client_name}, ${when} tarihli ${where} randevunuz onaylanmıştır. İyi günler dileriz, HAYY Beratung`;
}

/** Kurzzeichen wie in der Buchungsbestätigung, z. B. "AB12CD34". */
export function appointmentRef(a: Appointment): string {
  return a.id.slice(0, 8).toUpperCase();
}

/** Betrag laut Preisliste, abhängig von Dauer und Ort. */
export function appointmentAmount(a: Appointment): number {
  const minutes = (a.session_minutes ?? 50) as SessionLength;
  return PRICING.find((p) => p.id === planFor(minutes, a.session_format))?.amount ?? 120;
}

/** Link zur Zahlungsseite mit vorbelegtem Betrag und Verwendungszweck. */
export function paymentLink(a: Appointment, origin: string): string {
  const lang = ["tr", "de", "en"].includes(a.locale) ? a.locale : "tr";
  return `${origin}/${lang}/odeme?tutar=${appointmentAmount(a)}&ref=${appointmentRef(a)}`;
}

/** Nachricht nach der Sitzung mit dem Zahlungslink. */
export function paymentText(a: Appointment, origin: string): string {
  const url = paymentLink(a, origin);
  const amount = `${appointmentAmount(a)} €`;
  if (a.locale === "de") {
    return `Hallo ${a.client_name}, vielen Dank für das heutige Gespräch. Das Honorar (${amount}) können Sie bequem über diesen Link per PayPal oder Überweisung bezahlen: ${url} Herzliche Grüße, HAYY Beratung`;
  }
  if (a.locale === "en") {
    return `Hello ${a.client_name}, thank you for today's session. You can pay the fee (${amount}) by PayPal or bank transfer via this link: ${url} Best regards, HAYY Beratung`;
  }
  return `Merhaba ${a.client_name}, bugünkü görüşmemiz için teşekkür ederiz. Seans ücretini (${amount}) bu linkten PayPal veya banka havalesiyle ödeyebilirsiniz: ${url} İyi günler dileriz, HAYY Beratung`;
}

/** Absagetext mit der Bitte um einen neuen Termin. */
export function rejectionText(a: Appointment): string {
  const when = formatWhen(a.requested_date, a.requested_time, a.locale);
  if (a.locale === "de") {
    return `Hallo ${a.client_name}, leider können wir den Termin am ${when} nicht anbieten. Gern finden wir einen anderen Termin. Herzliche Grüße, HAYY Beratung`;
  }
  if (a.locale === "en") {
    return `Hello ${a.client_name}, unfortunately we cannot offer the appointment on ${when}. We'd be glad to find another time. Best regards, HAYY Beratung`;
  }
  return `Merhaba ${a.client_name}, ${when} tarihli randevuyu maalesef veremiyoruz. Dilerseniz başka bir gün ayarlayalım. İyi günler dileriz, HAYY Beratung`;
}

export const KIND_LABELS: Record<ClientRequest["kind"], string> = {
  availability: "Uygunluk talebi",
  seminar: "Seminer talebi",
  contact: "Mesaj",
};

export const STATUS_LABELS: Record<Appointment["status"], string> = {
  pending: "Bekliyor",
  confirmed: "Onaylandı",
  rejected: "Reddedildi",
  cancelled: "İptal",
};
