import { z } from "zod";
import { LOCATION_BY_KEY, SERVICE_IDS, type LocationKey, type PlanId } from "./content";
import { DATE_TAGS, LOCALES, type Locale } from "./i18n/config";
import type { Dict } from "./i18n/dictionaries/tr";

export const SESSION_FORMATS = ["online", "dreieich", "mannheim"] as const;
export type SessionFormat = (typeof SESSION_FORMATS)[number];

/**
 * Gesprächsdauer in Minuten: 50 = Sitzung, 75 und 100 = Erstgespräch.
 * Längere Termine belegen auch den folgenden Slot, das prüft die Datenbank.
 */
export const SESSION_LENGTHS = [50, 75, 100] as const;
export type SessionLength = (typeof SESSION_LENGTHS)[number];

/** Welche Preiszeile zu Dauer und Ort gehört. Online kostet wie eine Sitzung. */
export function planFor(minutes: SessionLength, format: SessionFormat): PlanId {
  if (minutes === 75) return "ilk75";
  if (minutes === 100) return "ilk100";
  return format === "online" ? "online" : "standart";
}

/** Die Städte sind nur bei Präsenzterminen relevant. */
export const LOCATION_KEYS = ["dreieich", "mannheim"] as const;

/** Orte heißen in allen Sprachen gleich. */
export const FORMAT_LABELS: Record<SessionFormat, string> = {
  online: "Online",
  dreieich: "Dreieich",
  mannheim: "Mannheim",
};

/** Montag bis Samstag. Online ist an keinen Standort gebunden. */
export const ONLINE_WEEKDAYS = [1, 2, 3, 4, 5, 6];

/**
 * An welchen Wochentagen dieser Ort überhaupt Termine anbietet.
 * Donnerstag gehört Mannheim, die übrigen Werktage Dreieich.
 * 0 = Sonntag, wie bei Date.getDay().
 */
export function allowedWeekdays(format: SessionFormat): number[] {
  if (format === "online") return ONLINE_WEEKDAYS;
  return LOCATION_BY_KEY[format as LocationKey].weekdays;
}

export function isOpenOn(format: SessionFormat, iso: string): boolean {
  const weekday = new Date(`${iso}T00:00:00`).getDay();
  return allowedWeekdays(format).includes(weekday);
}

export type BookingErrors = Dict["booking"]["errors"];

/**
 * Schema mit übersetzten Fehlermeldungen. Wird im Client und nochmals in der
 * Server Action geprüft, weil Server Actions auch per direktem POST erreichbar sind.
 */
export function makeBookingSchema(e: BookingErrors) {
  return z.object({
    locale: z.enum(LOCALES),
    serviceType: z.enum(SERVICE_IDS, { message: e.service }),
    sessionFormat: z.enum(SESSION_FORMATS, { message: e.format }),
    sessionMinutes: z.union([z.literal(50), z.literal(75), z.literal(100)], { message: e.length }),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, e.date)
      .refine((v) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return new Date(`${v}T00:00:00`) >= today;
      }, e.pastDate),
    time: z.string().regex(/^\d{2}:\d{2}$/, e.time),
    name: z.string().trim().min(2, e.name).max(120),
    email: z.email(e.email).max(180),
    phone: z
      .string()
      .trim()
      .min(6, e.phone)
      .max(40)
      .regex(/^[0-9+\s()/-]+$/, e.phoneFormat),
    notes: z.string().trim().max(1000).optional().or(z.literal("")),
    consent: z.literal(true, { message: e.consent }),
  });
}

export type BookingInput = z.infer<ReturnType<typeof makeBookingSchema>>;

export type BookingResult =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

/** Fehlercodes aus der Postgres-Funktion in verständliche Sätze übersetzen. */
export function translateDbError(message: string, e: BookingErrors): string {
  if (message.includes("RATE_LIMIT")) return e.rateLimit;
  if (message.includes("SLOT_TAKEN")) return e.slotTaken;
  if (message.includes("SLOT_BLOCKED")) return e.slotBlocked;
  if (message.includes("SLOT_UNAVAILABLE")) return e.slotUnavailable;
  if (message.includes("PAST_DATE")) return e.pastDate;
  return e.generic;
}

export function formatDate(iso: string, lang: Locale): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(DATE_TAGS[lang], {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
