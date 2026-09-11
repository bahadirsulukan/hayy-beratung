"use client";

// Basiert auf "Calendar Scheduler" von ruixen.com. Für HAYY angepasst:
// mehrsprachig, 24h-Slots, belegte Slots, responsives Layout.

import * as React from "react";
import { format, startOfToday, type Locale as DateLocale } from "date-fns";
import { tr } from "date-fns/locale";
import type { Matcher } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface CalendarSchedulerLabels {
  pickDay: string;
  bookedHint: string;
  booked: string;
  clear: string;
}

export interface CalendarSchedulerProps {
  timeSlots?: string[];
  /** Bereits vergebene Uhrzeiten für ein Datum. */
  bookedSlots?: (date: Date) => string[];
  /** Nicht wählbare Tage, z. B. Vergangenheit und Sonntage. */
  disabled?: Matcher | Matcher[];
  onConfirm?: (value: { date?: Date; time?: string }) => void;
  title?: string;
  confirmLabel?: string;
  labels?: CalendarSchedulerLabels;
  /** date-fns-Locale für Monats- und Wochentagsnamen. */
  dateLocale?: DateLocale;
  className?: string;
}

const DEFAULT_LABELS: CalendarSchedulerLabels = {
  pickDay: "Önce takvimden bir gün seçin",
  bookedHint: "Üstü çizili saatler dolu.",
  booked: "dolu",
  clear: "Temizle",
};

function CalendarScheduler({
  timeSlots = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  bookedSlots,
  disabled = { before: startOfToday() },
  onConfirm,
  title = "Gün ve saat seçin",
  confirmLabel = "Devam",
  labels = DEFAULT_LABELS,
  dateLocale = tr,
  className,
}: CalendarSchedulerProps) {
  const [date, setDate] = React.useState<Date | undefined>();
  const [time, setTime] = React.useState<string | undefined>();

  const booked = date && bookedSlots ? bookedSlots(date) : [];

  return (
    <Card className={cn("w-full border-none bg-transparent shadow-none", className)}>
      <CardHeader className="px-0 pt-0">
        <CardTitle className="display text-2xl font-medium text-ink">{title}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 px-0 lg:flex-row">
        {/* Kalender */}
        <div className="flex justify-center rounded-2xl border border-border bg-white p-3 lg:shrink-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => {
              setDate(d);
              // Neuer Tag, neue Slots: alte Uhrzeit verwerfen
              setTime(undefined);
            }}
            disabled={disabled}
            locale={dateLocale}
            weekStartsOn={1}
          />
        </div>

        {/* Uhrzeiten */}
        <div className="flex-1 rounded-2xl border border-border bg-white p-4">
          <p className="mb-3 text-sm font-medium text-muted-foreground">
            {date ? format(date, "d MMMM EEEE", { locale: dateLocale }) : labels.pickDay}
          </p>

          {date && (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
              {timeSlots.map((slot) => {
                const taken = booked.includes(slot);
                const active = time === slot;
                return (
                  <Button
                    key={slot}
                    type="button"
                    variant={active ? "default" : "outline"}
                    size="sm"
                    disabled={taken}
                    aria-pressed={active}
                    aria-label={taken ? `${slot}, ${labels.booked}` : slot}
                    className={cn("h-10 w-full rounded-full text-sm", taken && "line-through")}
                    onClick={() => setTime(slot)}
                  >
                    {slot}
                  </Button>
                );
              })}
            </div>
          )}

          {date && booked.length > 0 && (
            <p className="mt-3 text-xs text-muted-foreground">{labels.bookedHint}</p>
          )}
        </div>
      </CardContent>

      <CardFooter className="justify-between px-0 pb-0">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="rounded-full"
          onClick={() => {
            setDate(undefined);
            setTime(undefined);
          }}
        >
          {labels.clear}
        </Button>
        <Button
          type="button"
          className="h-11 rounded-full px-7 text-[15px]"
          onClick={() => onConfirm?.({ date, time })}
          disabled={!date || !time}
        >
          {confirmLabel}
        </Button>
      </CardFooter>
    </Card>
  );
}

export { CalendarScheduler };
