import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES, hasLocale, type Locale } from "@/lib/i18n/config";
import { updateAdminSession } from "@/lib/supabase/middleware";

/**
 * Sprache für Adressen ohne Präfix bestimmen.
 * Die Seite startet immer auf Türkisch, unabhängig von der Browsersprache:
 * Die Zielgruppe spricht Türkisch, hat das Handy aber oft auf Deutsch.
 * Nur wer im Sprachumschalter selbst gewechselt hat (Cookie), bekommt
 * beim nächsten Besuch seine Wahl.
 */
function preferredLocale(request: NextRequest): Locale {
  const chosen = request.cookies.get("NEXT_LOCALE")?.value;
  if (chosen && hasLocale(chosen)) return chosen;
  return DEFAULT_LOCALE;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Der Admin-Bereich ist einsprachig und bekommt deshalb kein
  // Sprachpräfix. Stattdessen wird hier die Session erneuert und geprüft.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return updateAdminSession(request);
  }

  const hasPrefix = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasPrefix) return;

  // Alte Links wie /randevu landen so auf /tr/randevu statt auf einer 404
  const locale = preferredLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Interne Pfade, Bilder, Videos und alles mit Dateiendung auslassen
  matcher: ["/((?!_next|api|images|videos|.*\\..*).*)"],
};
