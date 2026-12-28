"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  addDays,
  daysToRows,
  todayBerlin,
  validateClosure,
  validateDays,
  type ClosureInput,
  type DayHours,
} from "@/lib/hours";

type Result = { error?: string };

async function staffClient() {
  if (!isSupabaseConfigured()) return { error: "Supabase yapılandırılmamış." } as const;
  const supabase = await createClient();
  const { data: isStaff } = await supabase.rpc("is_staff");
  if (!isStaff) return { error: "Bu işlem için yetkiniz yok." } as const;
  return { supabase } as const;
}

/**
 * Wochenplan speichern. Erst die neuen Zeilen einfügen, dann die alten
 * löschen: Schlägt das Einfügen fehl, bleibt der bisherige Plan bestehen und
 * die Buchungsseite ist nie ohne Zeiten.
 */
export async function saveWeeklyHours(days: DayHours[]): Promise<Result> {
  const invalid = validateDays(days);
  if (invalid) return { error: invalid };

  const c = await staffClient();
  if ("error" in c) return { error: c.error };
  const { supabase } = c;

  const { data: old, error: readError } = await supabase.from("availability").select("id");
  if (readError) return { error: "Mevcut saatler okunamadı." };

  const rows = daysToRows(days);
  if (rows.length > 0) {
    const { error } = await supabase.from("availability").insert(rows);
    if (error) return { error: "Saatler kaydedilemedi." };
  }

  const oldIds = (old ?? []).map((r) => r.id);
  if (oldIds.length > 0) {
    const { error } = await supabase.from("availability").delete().in("id", oldIds);
    if (error) return { error: "Eski saatler silinemedi. Sayfayı yenileyip tekrar deneyin." };
  }

  revalidatePath("/admin/saatler");
  return {};
}

/** Zeitraum schließen: eine Sperrzeile pro Tag, wie die Buchungsfunktion sie erwartet. */
export async function addClosure(input: ClosureInput): Promise<Result> {
  const today = todayBerlin();
  const invalid = validateClosure(input, today);
  if (invalid) return { error: invalid };

  const c = await staffClient();
  if ("error" in c) return { error: c.error };

  const { error } = await c.supabase.from("blocked_slots").insert(closureRows(input, today));
  if (error) return { error: "Kapatma kaydedilemedi." };

  revalidatePath("/admin/saatler");
  return {};
}

function closureRows(input: ClosureInput, today: string) {
  const rows = [];
  for (let d = input.from < today ? today : input.from; d <= input.to; d = addDays(d, 1)) {
    rows.push({
      blocked_date: d,
      start_time: input.allDay ? null : input.start,
      end_time: input.allDay ? null : input.end,
      location: input.location === "all" ? null : input.location,
      reason: "Kapalı",
    });
  }
  return rows;
}

/** Eintrag ändern: neue Zeilen anlegen, erst danach die alten entfernen. */
export async function updateClosure(ids: string[], input: ClosureInput): Promise<Result> {
  if (!Array.isArray(ids) || ids.length === 0 || ids.length > 400) return { error: "Geçersiz veri." };
  const today = todayBerlin();
  const invalid = validateClosure(input, today);
  if (invalid) return { error: invalid };

  const c = await staffClient();
  if ("error" in c) return { error: c.error };

  const { error } = await c.supabase.from("blocked_slots").insert(closureRows(input, today));
  if (error) return { error: "Değişiklik kaydedilemedi." };

  const { error: delError } = await c.supabase.from("blocked_slots").delete().in("id", ids).is("event_id", null);
  if (delError) return { error: "Eski kayıt silinemedi. Sayfayı yenileyip kontrol edin." };

  revalidatePath("/admin/saatler");
  return {};
}

/** Einen zusammengefassten Zeitraum wieder öffnen. Sperren aus der Ajanda bleiben unberührt. */
export async function deleteClosure(ids: string[]): Promise<Result> {
  if (!Array.isArray(ids) || ids.length === 0 || ids.length > 400) return { error: "Geçersiz veri." };

  const c = await staffClient();
  if ("error" in c) return { error: c.error };

  const { error } = await c.supabase.from("blocked_slots").delete().in("id", ids).is("event_id", null);
  if (error) return { error: "Kapatma kaldırılamadı." };

  revalidatePath("/admin/saatler");
  return {};
}
