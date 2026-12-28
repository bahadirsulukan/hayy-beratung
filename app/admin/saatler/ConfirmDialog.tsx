"use client";

import { useEffect, useRef } from "react";
import { WarningCircle } from "@phosphor-icons/react";

/**
 * Eigene Rückfrage statt window.confirm. Das native <dialog> bringt
 * Fokusfalle und Escape zum Schließen bereits mit.
 */
export default function ConfirmDialog({
  open,
  title,
  text,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  text: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      // Klick auf den abgedunkelten Hintergrund schließt ebenfalls.
      onClick={(e) => e.target === e.currentTarget && onCancel()}
      aria-labelledby="confirm-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl bg-white p-0 text-ink shadow-xl backdrop:bg-ink/40 backdrop:backdrop-blur-[2px]"
    >
      <div className="p-6">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-warm-sand text-error">
          <WarningCircle size={24} aria-hidden />
        </span>
        <h2 id="confirm-title" className="mt-4 text-[17px] font-semibold">
          {title}
        </h2>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{text}</p>
        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            className="h-11 rounded-full border border-ink/15 px-5 text-[14px] font-medium text-ink/75 hover:border-ink/35"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-11 rounded-full bg-error px-5 text-[14px] font-semibold text-white hover:opacity-90"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
