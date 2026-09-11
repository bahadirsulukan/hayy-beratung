// Ist Supabase eingerichtet? Solange nicht, fällt /randevu auf die
// funktionierenden Kanäle (WhatsApp, Telefon, E-Mail) zurück.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}
