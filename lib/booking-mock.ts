/**
 * PLATZHALTER-Daten für den Terminkalender, solange Supabase nicht
 * eingerichtet ist. Die "belegten" Zeiten sind erfunden, aber pro Datum
 * immer gleich, damit der Kalender beim Neuladen nicht springt.
 */

export const MOCK_TIME_SLOTS = [
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

export function mockBookedSlots(date: Date): string[] {
  const seed = date.getFullYear() * 372 + date.getMonth() * 31 + date.getDate();
  return MOCK_TIME_SLOTS.filter((_, i) => (seed * 7 + i * 13) % 5 === 0);
}
