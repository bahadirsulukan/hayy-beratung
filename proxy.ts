import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES, hasLocale, type Locale } from "@/lib/i18n/config";
import { updateAdminSession } from "@/lib/supabase/middleware";

/**
 * Sprache für Adressen ohne Präfix bestimmen.
 * 1. Eine bewusst gewählte Sprache (Cookie aus dem Sprachumschalter) gewinnt.
 * 2. Steht Türkisch irgendwo in den Browsersprachen, nehmen wir Türkisch.
 *    Viele Menschen der Zielgruppe haben ihr Handy auf Deutsch eingestellt,
 *    sprechen aber lieber Türkisch.
 * 3. Sonst die erste unterstützte Browsersprache, am Ende Türkisch.
 */
function preferredLocale(request: NextRequest): Locale {
  const chosen = request.cookies.get("NEXT_LOCALE")?.value;
  if (chosen && hasLocale(chosen)) return chosen;

  const wanted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? parseFloat(q) : 1 };
    })
    .filter((w) => w.lang)
    .sort((a, b) => b.q - a.q);

  if (wanted.some((w) => w.lang === "tr")) return "tr";
  return wanted.map((w) => w.lang).find(hasLocale) ?? DEFAULT_LOCALE;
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
