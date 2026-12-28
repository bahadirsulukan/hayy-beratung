"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  HOUR_LOCATIONS,
  LOCATION_LABEL,
  TIME_OPTIONS,
  WEEKDAYS,
  type ClosureGroup,
  type DayHours,
  type HourLocation,
} from "@/lib/hours";
import { saveWeeklyHours } from "./actions";
import ClosureList from "./ClosureList";

const card = "rounded-3xl border border-ink/8 bg-white p-5 sm:p-6";
const select = "rounded-xl border border-ink/15 bg-white px-2.5 py-2 text-[14px] text-ink disabled:opacity-40";
const button =
  "rounded-full bg-hayy-blue px-5 py-2.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50";

export default function HoursManager({
  initialDays,
  closures,
  today,
  readOnly = false,
}: {
  initialDays: DayHours[];
  closures: ClosureGroup[];
  today: string;
  readOnly?: boolean;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [days, setDays] = useState(initialDays);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const run = (fn: () => Promise<{ error?: string }>, ok: string, after?: () => void) => {
    setMessage(null);
    if (readOnly) return setMessage({ ok: false, text: "Önizlemede kaydedilmez." });
    start(async () => {
      const res = await fn();
      if (res.error) return setMessage({ ok: false, text: res.error });
      after?.();
      setMessage({ ok: true, text: ok });
      router.refresh();
    });
  };

  const update = (dow: number, patch: Partial<DayHours>) => {
    setDays((all) => all.map((d) => (d.dow === dow ? { ...d, ...patch } : d)));
    setDirty(true);
  };

  const toggleLocation = (d: DayHours, l: HourLocation) =>
    update(d.dow, { locations: d.locations.includes(l) ? d.locations.filter((x) => x !== l) : [...d.locations, l] });

  return (
    <div className="space-y-6">
      {message && (
        <p
          role="status"
          className={`rounded-2xl px-4 py-3 text-[14px] ${message.ok ? "bg-sky-mist text-hayy-blue" : "bg-warm-sand text-error"}`}
        >
          {message.text}
        </p>
      )}

      {/* ── Wochenplan ── */}
      <section className={card}>
        <h2 className="text-[17px] font-semibold text-ink">Haftalık çalışma saatleri</h2>
        <p className="mt-1 text-[14px] text-muted">
          Online randevu sayfası bu saatlere göre boş saat gösterir. Seanslar saat başı başlar.
        </p>

        <div className="mt-5 divide-y divide-ink/8">
          {WEEKDAYS.map(({ dow, label }) => {
            const d = days.find((x) => x.dow === dow)!;
            return (
              <div key={dow} className="flex flex-wrap items-center gap-x-5 gap-y-3 py-3.5">
                <label className="flex w-36 items-center gap-2.5 text-[15px] font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={d.open}
                    onChange={(e) => update(dow, { open: e.target.checked })}
                    className="size-4 accent-hayy-blue"
                  />
                  {label}
                </label>

                {d.open ? (
                  <>
                    <div className="flex items-center gap-2 text-[14px] text-muted">
                      <span>İlk seans</span>
                      <select value={d.first} onChange={(e) => update(dow, { first: e.target.value })} className={select}>
                        {TIME_OPTIONS.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                      <span>Son seans</span>
                      <select value={d.last} onChange={(e) => update(dow, { last: e.target.value })} className={select}>
                        {TIME_OPTIONS.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {HOUR_LOCATIONS.map((l) => (
                        <label
                          key={l}
                          className={`cursor-pointer rounded-full border px-3 py-1.5 text-[13.5px] font-medium ${
                            d.locations.includes(l) ? "border-hayy-blue bg-sky-mist text-hayy-blue" : "border-ink/15 text-ink/60"
                          }`}
                        >
                          <input type="checkbox" checked={d.locations.includes(l)} onChange={() => toggleLocation(d, l)} className="sr-only" />
                          {LOCATION_LABEL[l]}
                        </label>
                      ))}
                    </div>
                  </>
                ) : (
                  <span className="text-[14px] text-muted">Kapalı</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={pending || !dirty}
            onClick={() => run(() => saveWeeklyHours(days), "Çalışma saatleri kaydedildi.", () => setDirty(false))}
            className={button}
          >
            Saatleri kaydet
          </button>
          {dirty && <span className="text-[13.5px] text-error">Kaydedilmemiş değişiklik var</span>}
        </div>
        <p className="mt-3 text-[13px] text-muted">
          Uzun seanslar (75 ve 100 dk) en geç kapanıştan önce bitecek saatte başlayabilir.
        </p>
      </section>

      <ClosureList initial={closures} today={today} readOnly={readOnly} />
    </div>
  );
}

