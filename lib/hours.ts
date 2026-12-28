/**
 * Arbeitszeiten und Schließtage für das Admin-Panel.
 *
 * Gespeichert wird in den bestehenden Tabellen `availability` (Wochenplan)
 * und `blocked_slots` (geschlossene Tage). Die Buchungsseite liest beide über
 * free_slots/create_appointment, Änderungen gelten also sofort.
 */

export const HOUR_LOCATIONS = ["online", "dreieich", "mannheim"] as const;
export type HourLocation = (typeof HOUR_LOCATIONS)[number];

export const LOCATION_LABEL: Record<HourLocation, string> = {
  online: "Online",
  dreieich: "Dreieich",
  mannheim: "Mannheim",
};

/** Raster der Buchungsseite: 50 Minuten Sitzung + 10 Minuten Puffer. */
export const SLOT_MINUTES = 60;

/** Reihenfolge Montag bis Sonntag, Werte wie Postgres `extract(dow)` (0 = Sonntag). */
export const WEEKDAYS: { dow: number; label: string }[] = [
  { dow: 1, label: "Pazartesi" },
  { dow: 2, label: "Salı" },
  { dow: 3, label: "Çarşamba" },
  { dow: 4, label: "Perşembe" },
  { dow: 5, label: "Cuma" },
  { dow: 6, label: "Cumartesi" },
  { dow: 0, label: "Pazar" },
];

export type AvailabilityRow = {
  id: string;
  weekday: number;
  start_time: string;
  end_time: string;
  location: HourLocation;
  slot_minutes: number;
};

export type BlockRow = {
  id: string;
  blocked_date: string;
  start_time: string | null;
  end_time: string | null;
  location: HourLocation | null;
  reason: string | null;
  /** Zeilen eines Eintrags haben denselben Zeitstempel (eine Transaktion). */
  created_at?: string;
  /** Gesetzt, wenn die Sperre aus einem Ajanda-Eintrag stammt. */
  event_id?: string | null;
};

/** Ein Wochentag im Formular. `first`/`last` sind Startzeiten der ersten und letzten Sitzung. */
export type DayHours = {
  dow: number;
  open: boolean;
  first: string;
  last: string;
  locations: HourLocation[];
};

export type ClosureInput = {
  from: string;
  to: string;
  allDay: boolean;
  start: string;
  end: string;
  location: HourLocation | "all";
};

/** Auswahl im Formular: 07:00 bis 22:00 in halben Stunden. */
export const TIME_OPTIONS: string[] = Array.from({ length: 31 }, (_, i) => fromMinutes(7 * 60 + i * 30));

export function toMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export function fromMinutes(min: number): string {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

export function isIsoDate(v: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T12:00:00Z`));
}

/** Heutiges Datum in Deutschland, unabhängig von der Serverzeitzone. */
export function todayBerlin(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin" }).format(new Date());
}

export function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Datenbankzeilen in sieben Formularzeilen (Mo–So) umwandeln. */
export function rowsToDays(rows: AvailabilityRow[]): DayHours[] {
  return WEEKDAYS.map(({ dow }) => {
    const own = rows.filter((r) => r.weekday === dow);
    if (own.length === 0) return { dow, open: false, first: "11:00", last: "20:00", locations: [] };
    const start = Math.min(...own.map((r) => toMinutes(r.start_time)));
    const lastStart = Math.max(...own.map((r) => toMinutes(r.end_time) - (r.slot_minutes || SLOT_MINUTES)));
    return {
      dow,
      open: true,
      first: fromMinutes(start),
      last: fromMinutes(Math.max(start, lastStart)),
      locations: HOUR_LOCATIONS.filter((l) => own.some((r) => r.location === l)),
    };
  });
}

export function validateDays(days: DayHours[]): string | null {
  if (days.length !== 7) return "Geçersiz veri.";
  for (const d of days) {
    const name = WEEKDAYS.find((w) => w.dow === d.dow)?.label ?? "?";
    if (!d.open) continue;
    if (!TIME_OPTIONS.includes(d.first) || !TIME_OPTIONS.includes(d.last)) return `${name}: geçersiz saat.`;
    if (toMinutes(d.last) < toMinutes(d.first)) return `${name}: son seans ilk seanstan önce olamaz.`;
    if (d.locations.length === 0) return `${name}: en az bir yer seçin ya da günü kapatın.`;
    if (d.locations.some((l) => !HOUR_LOCATIONS.includes(l))) return `${name}: geçersiz yer.`;
  }
  return null;
}

/** Formularzeilen in Datenbankzeilen. Ende = Start der letzten Sitzung + Raster. */
export function daysToRows(days: DayHours[]) {
  return days.flatMap((d) =>
    d.open
      ? d.locations.map((location) => ({
          weekday: d.dow,
          location,
          start_time: d.first,
          end_time: fromMinutes(toMinutes(d.last) + SLOT_MINUTES),
          slot_minutes: SLOT_MINUTES,
        }))
      : [],
  );
}

export function validateClosure(c: ClosureInput, today: string): string | null {
  if (!isIsoDate(c.from) || !isIsoDate(c.to)) return "Lütfen geçerli tarih girin.";
  if (c.to < c.from) return "Bitiş tarihi başlangıçtan önce olamaz.";
  if (c.to < today) return "Geçmiş bir tarih kapatılamaz.";
  const days = (Date.parse(`${c.to}T12:00:00Z`) - Date.parse(`${c.from}T12:00:00Z`)) / 86_400_000 + 1;
  if (days > 366) return "En fazla bir yıllık aralık kapatılabilir.";
  if (c.location !== "all" && !HOUR_LOCATIONS.includes(c.location)) return "Geçersiz yer.";
  if (!c.allDay) {
    if (!TIME_OPTIONS.includes(c.start) || !TIME_OPTIONS.includes(c.end)) return "Geçersiz saat.";
    if (toMinutes(c.end) <= toMinutes(c.start)) return "Bitiş saati başlangıçtan sonra olmalı.";
  }
  return null;
}

export type ClosureGroup = {
  ids: string[];
  from: string;
  to: string;
  start: string | null;
  end: string | null;
  location: HourLocation | null;
  created: string;
};

/**
 * Aufeinanderfolgende Tage eines Eintrags zu einem Zeitraum zusammenfassen.
 * Getrennt angelegte Einträge bleiben getrennt (anderer created_at), damit
 * jeder für sich bearbeitet oder gelöscht werden kann.
 */
export function groupClosures(rows: BlockRow[]): ClosureGroup[] {
  const sorted = [...rows].sort((a, b) => a.blocked_date.localeCompare(b.blocked_date));
  const groups: ClosureGroup[] = [];
  for (const r of sorted) {
    const start = r.start_time?.slice(0, 5) ?? null;
    const end = r.end_time?.slice(0, 5) ?? null;
    const created = r.created_at ?? "";
    const g = groups.find(
      (x) =>
        x.created === created &&
        x.start === start &&
        x.end === end &&
        x.location === r.location &&
        addDays(x.to, 1) === r.blocked_date,
    );
    if (g) {
      g.to = r.blocked_date;
      g.ids.push(r.id);
    } else {
      groups.push({ ids: [r.id], from: r.blocked_date, to: r.blocked_date, start, end, location: r.location, created });
    }
  }
  return groups.sort((a, b) => a.from.localeCompare(b.from));
}

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

/** Gespeicherten Zeitraum zurück ins Formular. */
export function groupToInput(g: ClosureGroup): ClosureInput {
  return {
    from: g.from,
    to: g.to,
    allDay: g.start === null,
    start: g.start ?? "11:00",
    end: g.end ?? "13:00",
    location: g.location ?? "all",
  };
}

export function shortDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
