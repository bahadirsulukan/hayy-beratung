import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Rückkehr von Google. Supabase hängt einen einmaligen Code an, der hier
 * gegen eine Session (Cookies) getauscht wird. Lehnt Supabase ab, etwa weil
 * zu der Google-Adresse kein Konto existiert, kommt stattdessen ?error=.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}/admin`);
  }

  const denied = (searchParams.get("error_description") ?? "").toLowerCase().includes("signup");
  return NextResponse.redirect(`${origin}/admin/login?error=${denied ? "unknown" : "google"}`);
}
