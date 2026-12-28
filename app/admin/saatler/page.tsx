import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import HoursManager from "./HoursManager";
import HoursShell from "./HoursShell";
import { loadHours } from "./load";

export const dynamic = "force-dynamic";

export default async function HoursPage() {
  if (!isSupabaseConfigured()) redirect("/admin");
  const supabase = await createClient();
  const { data: isStaff } = await supabase.rpc("is_staff");
  if (!isStaff) redirect("/admin");

  const { today, days, closures, error } = await loadHours(supabase);
  return (
    <HoursShell back="/admin" error={error}>
      <HoursManager initialDays={days} closures={closures} today={today} />
    </HoursShell>
  );
}
