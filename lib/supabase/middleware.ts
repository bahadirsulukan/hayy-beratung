import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from "./config";

/**
 * Hält die Admin-Session frisch und schützt /admin.
 *
 * Server Components dürfen keine Cookies setzen, deshalb muss der Token
 * hier im Proxy erneuert werden. getUser() prüft gegen den Auth-Server;
 * getSession() würde einem gefälschten Cookie vertrauen.
 */
export async function updateAdminSession(request: NextRequest) {
  const isLogin = request.nextUrl.pathname === "/admin/login";

  // Rückkehr von Google: Hier gibt es noch keine Session, sie entsteht erst
  // im Route Handler. Ohne diese Ausnahme ginge es direkt zurück zum Login.
  if (request.nextUrl.pathname.startsWith("/admin/auth/")) {
    return NextResponse.next({ request });
  }

  if (!isSupabaseConfigured()) {
    // Ohne Supabase gibt es nichts zu schützen und nichts anzuzeigen.
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (user && isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}
