"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import {
  makeBookingSchema,
  translateDbError,
  type BookingResult,
  type SessionFormat,
  type SessionLength,
} from "@/lib/booking";
import { ipHash } from "@/lib/server/ip";
import { notifyClient, notifyCounselorAppointment } from "@/lib/server/notify";
import type { Appointment } from "@/lib/admin";

/** Freie Startzeiten für Datum, Ort und Dauer. Liest nie fremde Termine aus. */
export async function getFreeSlots(
  date: string,
  location: SessionFormat,
  minutes: SessionLength = 50,
): Promise<string[]> {
  if (!isSupabaseConfigured()) return [];

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("free_slots", {
    p_date: date,
    p_location: location,
    p_minutes: minutes,
  });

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
    p_session_minutes: v.sessionMinutes,
  });

  if (error) {
    return { ok: false, error: translateDbError(error.message, e) };
  }

  // Eingangsbestätigung an die Person und Hinweis an die Beratung.
  const appointment: Appointment = {
    id: String(data),
    client_name: v.name,
    email: v.email,
    phone: v.phone,
    service_type: v.serviceType,
    session_format: v.sessionFormat,
    session_minutes: v.sessionMinutes,
    requested_date: v.date,
    requested_time: v.time,
    status: "pending",
    notes: v.notes || null,
    locale: v.locale,
    created_at: new Date().toISOString(),
  };
  await Promise.all([notifyClient(appointment, "received"), notifyCounselorAppointment(appointment)]);

  return { ok: true, reference: String(data).slice(0, 8).toUpperCase() };
}
