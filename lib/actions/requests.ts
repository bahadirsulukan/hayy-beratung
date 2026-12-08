"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import {
  REQUEST_KINDS,
  makeRequestSchema,
  translateRequestError,
  type RequestKind,
  type RequestResult,
} from "@/lib/requests";
import { ipHash } from "@/lib/server/ip";
import { notifyRequest } from "@/lib/server/notify";

/**
 * Nimmt Terminanfragen, Seminaranfragen und Kontaktnachrichten entgegen.
 * Wird wie die Terminbuchung auch serverseitig nochmals vollständig
 * validiert, weil Server Actions per direktem POST erreichbar sind.
 */
export async function createRequest(raw: unknown): Promise<RequestResult> {
  const input = (raw ?? {}) as Record<string, unknown>;

  const rawLocale = String(input.locale ?? "");
  const lang: Locale = hasLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const e = getDictionary(lang).forms.errors;

  const rawKind = String(input.kind ?? "");
  if (!(REQUEST_KINDS as readonly string[]).includes(rawKind)) {
    return { ok: false, error: e.generic };
  }
  const kind = rawKind as RequestKind;

  if (!isSupabaseConfigured()) {
    return { ok: false, error: e.notReady };
  }

  const parsed = makeRequestSchema(kind, e).safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: e.form,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const v = parsed.data;
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("create_request", {
    p_kind: kind,
    p_name: v.name,
    p_email: v.email,
    p_phone: v.phone ?? "",
    p_organization: v.organization ?? "",
    p_participants: v.participants ?? "",
    p_message: v.message,
    p_locale: v.locale,
    p_ip_hash: await ipHash(),
  });

  if (error) {
    return { ok: false, error: translateRequestError(error.message, e) };
  }

  await notifyRequest({
    kind,
    name: v.name,
    email: v.email,
    phone: v.phone || null,
    message: v.message,
    locale: v.locale,
  });

  return { ok: true, reference: String(data).slice(0, 8).toUpperCase() };
}
