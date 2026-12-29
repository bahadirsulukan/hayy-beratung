"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { SessionFormat, SessionLength } from "@/lib/booking";
import type { ServiceId } from "@/lib/content";

export type Selection = {
  /** Gewählter Beratungsbereich; null, solange noch nichts gewählt ist. */
  service: ServiceId | null;
  minutes: SessionLength;
  format: SessionFormat;
  date: string | null;
  time: string | null;
};

type Ctx = { selection: Selection; update: (patch: Partial<Selection>) => void };

const SelectionContext = createContext<Ctx | null>(null);

/**
 * Gemeinsamer Zustand für Buchungsformular und Infokarte daneben.
 * Beide liegen in getrennten Spalten der Seite, deshalb ein Context statt Props.
 * Start: 75-Minuten-Erstgespräch, weil das für neue Klienten empfohlen ist,
 * und ein Präsenztermin in Dreieich.
 */
export function BookingSelectionProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<Selection>({
    service: null,
    minutes: 75,
    format: "dreieich",
    date: null,
    time: null,
  });
  const update = useCallback(
    (patch: Partial<Selection>) => setSelection((prev) => ({ ...prev, ...patch })),
    [],
  );
  return <SelectionContext.Provider value={{ selection, update }}>{children}</SelectionContext.Provider>;
}

export function useBookingSelection(): Ctx {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error("useBookingSelection braucht BookingSelectionProvider");
  return ctx;
}
