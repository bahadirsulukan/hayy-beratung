import type { SupabaseClient } from "@supabase/supabase-js";
import { groupClosures, rowsToDays, todayBerlin, type AvailabilityRow, type BlockRow } from "@/lib/hours";

/** Wochenplan und kommende Schließtage laden. Sperren aus der Ajanda verwaltet die Ajanda selbst. */
export async function loadHours(supabase: SupabaseClient) {
  const today = todayBerlin();
  const [availRes, blockRes] = await Promise.all([
    supabase.from("availability").select("*"),
    supabase.from("blocked_slots").select("*").gte("blocked_date", today),
  ]);
  const blocks = ((blockRes.data ?? []) as BlockRow[]).filter((b) => !b.event_id);
  return {
    today,
    days: rowsToDays((availRes.data ?? []) as AvailabilityRow[]),
    closures: groupClosures(blocks),
    error: (availRes.error ?? blockRes.error) ? "Saatler okunamadı." : null,
  };
}
