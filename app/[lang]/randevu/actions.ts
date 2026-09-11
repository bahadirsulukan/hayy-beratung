"use server";

import { createHash } from "crypto";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import {
  makeBookingSchema,
  translateDbError,
  type BookingResult,
  type SessionFormat,
} from "@/lib/booking";

/**
 * IP nur gehasht weitergeben. Das reicht fürs Rate-Limit und vermeidet,
 * dass eine personenbeziehbare Adresse in der Datenbank landet.
 */
async function ipHash(): Promise<string> {
  const h = await headers();
  const raw = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const salt = process.env.RATE_LIMIT_SALT ?? "hayy-beratung";
  return createHash("sha256").update(`${salt}:${raw}`).digest("hex");
}

/** Freie Slots für Datum und Ort. Liest nie fremde Termine aus. */
export async function getFreeSlots(date: string, location: SessionFormat): Promise<string[]> {
  if (!isSupabaseConfigured()) return [];

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("free_slots", { p_date: date, p_location: location });

  if (error || !data) return [];
  return (data as { slot: string }[]).map((r) => r.slot.slice(0, 5));
}

export async function createBooking(raw: unknown): Promise<BookingResult> {
  // Sprache zuerst bestimmen, damit auch Fehler in der richtigen Sprache kommen
  const rawLocale = String((raw as { locale?: unknown } | null)?.locale ?? "");
  const lang: Locale = hasLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const e = getDictionary(lang).booking.errors;

  if (!isSupabaseConfigured()) {
    return { ok: false, error: e.notReady };
  }

  // Server Actions sind auch per direktem POST erreichbar, deshalb wird hier
  // unabhängig vom Client nochmal vollständig validiert.
  const parsed = makeBookingSchema(e).safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: e.form,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const v = parsed.data;
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("create_appointment", {
    p_client_name: v.name,
    p_email: v.email,
    p_phone: v.phone,
    p_service_type: v.serviceType,
    p_session_format: v.sessionFormat,
    p_date: v.date,
    p_time: v.time,
    p_notes: v.notes ?? "",
    p_locale: v.locale,
    p_ip_hash: await ipHash(),
  });

  if (error) {
    return { ok: false, error: translateDbError(error.message, e) };
  }

  // Benachrichtigung an die Beratung. Phase 5 ersetzt das durch
  // Resend-E-Mail und Twilio-SMS/WhatsApp.
  await notifyCounselor(String(data), v.name, v.date, v.time, v.sessionFormat);

  return { ok: true, reference: String(data).slice(0, 8).toUpperCase() };
}

async function notifyCounselor(id: string, name: string, date: string, time: string, format: string) {
  if (process.env.NOTIFICATIONS_DRY_RUN !== "false") {
    console.log(`[randevu] yeni talep ${id}: ${name}, ${date} ${time}, ${format}`);
    return;
  }
  // TODO Phase 5: Resend + Twilio anbinden.
}
