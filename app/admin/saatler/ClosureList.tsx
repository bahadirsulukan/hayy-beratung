"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CaretRight, Plus } from "@phosphor-icons/react";
import {
  HOUR_LOCATIONS,
  LOCATION_LABEL,
  TIME_OPTIONS,
  groupToInput,
  shortDate,
  type ClosureGroup,
  type ClosureInput,
} from "@/lib/hours";
import { addClosure, deleteClosure, updateClosure } from "./actions";
import ConfirmDialog from "./ConfirmDialog";

const field = "h-11 rounded-xl border border-ink/15 bg-white px-3 text-[14px] text-ink";

/** Kapalı günler: Liste, jeder Eintrag antippen zum Bearbeiten oder Löschen. */
export default function ClosureList({
  initial,
  today,
  readOnly,
}: {
  initial: ClosureGroup[];
  today: string;
  readOnly: boolean;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [items, setItems] = useState(initial);
  // null = Formular zu, "new" = neuer Eintrag, sonst die ID des bearbeiteten Eintrags
  const [editing, setEditing] = useState<null | "new" | string>(null);
  const [form, setForm] = useState<ClosureInput>(blank(today));
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [asking, setAsking] = useState(false);

  // Nach dem Speichern liefert der Server die neue Liste.
  useEffect(() => setItems(initial), [initial]);

  const openNew = () => {
    setForm(blank(today));
    setEditing("new");
    setMessage(null);
  };
  const openEdit = (g: ClosureGroup) => {
    setForm(groupToInput(g));
    setEditing(g.ids[0]);
    setMessage(null);
  };
  const current = items.find((g) => g.ids[0] === editing);

  const run = (fn: () => Promise<{ error?: string }>, ok: string, simulate: () => void) => {
    setMessage(null);
    if (readOnly) {
      // Vorschau: nur im Browser, nichts wird gespeichert.
      simulate();
      setEditing(null);
      setMessage({ ok: true, text: `${ok} (Önizleme: kaydedilmedi)` });
      return;
    }
    start(async () => {
      const res = await fn();
      if (res.error) return setMessage({ ok: false, text: res.error });
      setEditing(null);
      setMessage({ ok: true, text: ok });
      router.refresh();
    });
  };

  const asGroup = (id: string): ClosureGroup => ({
    ids: [id],
    from: form.from,
    to: form.to,
    start: form.allDay ? null : form.start,
    end: form.allDay ? null : form.end,
    location: form.location === "all" ? null : form.location,
    created: id,
  });

  const save = () => {
    if (form.to < form.from) return setMessage({ ok: false, text: "Bitiş tarihi başlangıçtan önce olamaz." });
    if (editing === "new") {
      run(() => addClosure(form), "Eklendi.", () =>
        setItems((all) => [...all, asGroup(`local-${Date.now()}`)].sort((a, b) => a.from.localeCompare(b.from))),
      );
    } else if (current) {
      run(() => updateClosure(current.ids, form), "Değişiklik kaydedildi.", () =>
        setItems((all) => all.map((g) => (g === current ? asGroup(current.ids[0]) : g))),
      );
    }
  };

  const remove = () => {
    setAsking(false);
    if (!current) return;
    run(() => deleteClosure(current.ids), "Silindi.", () => setItems((all) => all.filter((g) => g !== current)));
  };

  return (
    <section className="rounded-3xl border border-ink/8 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-semibold text-ink">Kapalı günler ve saatler</h2>
          <p className="mt-1 text-[14px] text-muted">Tatil, izin ya da dolu olduğunuz günler. Bu zamanlarda online randevu alınamaz.</p>
        </div>
        {editing === null && (
          <button
            type="button"
            onClick={openNew}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-hayy-blue px-5 text-[14px] font-semibold text-white hover:opacity-90"
          >
            <Plus size={16} weight="bold" aria-hidden />
            Ekle
          </button>
        )}
      </div>

      {message && (
        <p
          role="status"
          className={`mt-4 rounded-2xl px-4 py-3 text-[14px] ${message.ok ? "bg-sky-mist text-hayy-blue" : "bg-warm-sand text-error"}`}
        >
          {message.text}
        </p>
      )}

      {editing !== null && (
        <div className="mt-5 rounded-2xl border border-hayy-blue/30 bg-sky-mist/40 p-4 sm:p-5">
          <h3 className="text-[15px] font-semibold text-ink">{editing === "new" ? "Yeni kapalı gün" : "Kaydı düzenle"}</h3>
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <Field label="Başlangıç">
              <input
                type="date"
                min={today}
                value={form.from}
                onChange={(e) => setForm((f) => ({ ...f, from: e.target.value, to: f.to < e.target.value ? e.target.value : f.to }))}
                className={field}
              />
            </Field>
            <Field label="Bitiş">
              <input
                type="date"
                min={form.from}
                value={form.to}
                onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))}
                className={field}
              />
            </Field>
            <Field label="Yer">
              <select
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value as ClosureInput["location"] }))}
                className={field}
              >
                <option value="all">Tüm yerler</option>
                {HOUR_LOCATIONS.map((l) => (
                  <option key={l} value={l}>
                    {LOCATION_LABEL[l]}
                  </option>
                ))}
              </select>
            </Field>
            <label className="flex h-11 items-center gap-2 text-[14px] text-ink">
              <input
                type="checkbox"
                checked={form.allDay}
                onChange={(e) => setForm((f) => ({ ...f, allDay: e.target.checked }))}
                className="size-4 accent-hayy-blue"
              />
              Tüm gün
            </label>
            {!form.allDay && (
              <>
                <Field label="Saatinden">
                  <select value={form.start} onChange={(e) => setForm((f) => ({ ...f, start: e.target.value }))} className={field}>
                    {TIME_OPTIONS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Saatine kadar">
                  <select value={form.end} onChange={(e) => setForm((f) => ({ ...f, end: e.target.value }))} className={field}>
                    {TIME_OPTIONS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
              </>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={pending}
              onClick={save}
              className="h-11 rounded-full bg-hayy-blue px-5 text-[14px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
            >
              Kaydet
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => setEditing(null)}
              className="h-11 rounded-full border border-ink/15 bg-white px-5 text-[14px] font-medium text-ink/75 hover:border-ink/35"
            >
              Vazgeç
            </button>
            {editing !== "new" && (
              <button
                type="button"
                disabled={pending}
                onClick={() => setAsking(true)}
                className="ml-auto h-11 rounded-full px-4 text-[14px] font-semibold text-error hover:bg-warm-sand disabled:opacity-50"
              >
                Sil
              </button>
            )}
          </div>
        </div>
      )}

      <h3 className="mt-7 text-[13px] font-semibold tracking-wide text-muted uppercase">Kapalı olanlar</h3>
      {items.length === 0 ? (
        <p className="mt-2 text-[14px] text-muted">Şu an kapalı gün yok. Eklemek için “Ekle”ye basın.</p>
      ) : (
        <ul className="mt-2 divide-y divide-ink/8">
          {items.map((g) => (
            <li key={g.ids[0]}>
              <button
                type="button"
                onClick={() => openEdit(g)}
                aria-label={`${describe(g)} – düzenle`}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-cream ${
                  editing === g.ids[0] ? "bg-sky-mist/50" : ""
                }`}
              >
                <span className="text-[15px] text-ink">
                  <span className="font-medium">{g.from === g.to ? shortDate(g.from) : `${shortDate(g.from)} – ${shortDate(g.to)}`}</span>
                  <span className="text-muted">
                    {" · "}
                    {g.start ? `${g.start}–${g.end ?? ""}` : "Tüm gün"}
                    {" · "}
                    {g.location ? LOCATION_LABEL[g.location] : "Tüm yerler"}
                  </span>
                </span>
                <CaretRight size={16} className="shrink-0 text-muted" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={asking}
        title="Kayıt silinsin mi?"
        text={`${current ? describe(current) : ""} tekrar online randevuya açılır.`}
        confirmLabel="Sil"
        onConfirm={remove}
        onCancel={() => setAsking(false)}
      />
    </section>
  );
}

function blank(today: string): ClosureInput {
  return { from: today, to: today, allDay: true, start: "11:00", end: "13:00", location: "all" };
}

function describe(g: ClosureGroup): string {
  const date = g.from === g.to ? shortDate(g.from) : `${shortDate(g.from)} – ${shortDate(g.to)}`;
  return `${date}, ${g.start ? `${g.start}–${g.end}` : "tüm gün"}, ${g.location ? LOCATION_LABEL[g.location] : "tüm yerler"}`;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-[13px] text-muted">
      {label}
      {children}
    </label>
  );
}
