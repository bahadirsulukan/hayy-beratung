"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { notifyClient } from "@/lib/server/notify";
import {
  APPOINTMENT_STATUSES,
  REQUEST_STATUSES,
  type AppointmentStatus,
  type RequestStatus,
  type ActionState,
  type Appointment,
} from "@/lib/admin";


export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase yapılandırılmamış. .env.local dosyasını kontrol edin." };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "E-posta ve şifre gerekli." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    // Bewusst unspezifisch: verrät nicht, ob die Adresse existiert.
    return { error: "E-posta ya da şifre hatalı." };
  }

  redirect("/admin");
}

/**
 * Leitet zu Google weiter. Zurück kommt man über /admin/auth/callback.
 * Neue Konten entstehen dabei nicht, solange in Supabase die Registrierung
 * aus ist: Google funktioniert nur für bereits angelegte Adressen, und die
 * Daten sieht ohnehin nur, wer in der Tabelle staff steht.
 */
export async function signInWithGoogle() {
  if (!isSupabaseConfigured()) redirect("/admin/login?error=config");

  const h = await headers();
  const origin =
    h.get("origin") ?? `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/admin/auth/callback`,
      // Immer die Kontoauswahl zeigen, falls mehrere Google-Konten angemeldet sind.
      queryParams: { prompt: "select_account" },
    },
  });

  if (error || !data.url) redirect("/admin/login?error=google");
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function setAppointmentStatus(id: string, status: AppointmentStatus) {
  if (!APPOINTMENT_STATUSES.includes(status)) return;

  const supabase = await createClient();

  // Nur bei einem echten Wechsel benachrichtigen, nicht bei Doppelklick.
  const { data: before } = await supabase
    .from("appointments")
    .select("status")
    .eq("id", id)
    .single();
  if (!before || before.status === status) return;

  // RLS lässt das nur für eingetragenes Personal zu. Ohne Berechtigung
  // kommt keine Zeile zurück, dann wird auch nichts verschickt.
  const { data: updated } = await supabase
    .from("appointments")
    .update({ status })
    .eq("id", id)
    .select("*")
    .single();
  revalidatePath("/admin");

  if (updated && status !== "pending") {
    await notifyClient(updated as Appointment, status);
  }
}

export async function setRequestStatus(id: string, status: RequestStatus) {
  if (!REQUEST_STATUSES.includes(status)) return;

  const supabase = await createClient();
  await supabase.from("requests").update({ status }).eq("id", id);
  revalidatePath("/admin");
}
