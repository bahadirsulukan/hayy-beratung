"use client";

import { useTransition } from "react";
import { WhatsappLogo, EnvelopeSimple, CircleNotch } from "@phosphor-icons/react";
import { KIND_LABELS, waLink, type ClientRequest } from "@/lib/admin";
import { setRequestStatus } from "./actions";

export default function RequestCard({ request: r }: { request: ClientRequest }) {
  const [pending, startTransition] = useTransition();

  const update = (status: ClientRequest["status"]) => () =>
    startTransition(async () => {
      await setRequestStatus(r.id, status);
    });

  const created = new Date(r.created_at).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
  });

  return (
    <article className="rounded-3xl border border-ink/10 bg-white p-5 lg:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[16.5px] font-semibold text-ink">
            {r.organization ? `${r.organization} — ${r.name}` : r.name}
          </h3>
          <p className="mt-1 text-[14px] text-muted">
            {KIND_LABELS[r.kind]} · {created}
            {r.participants && ` · ${r.participants} kişi`}
          </p>
        </div>
        {r.status === "new" && (
          <span className="rounded-full bg-hayy-blue px-3 py-1 text-[12px] font-semibold text-cream">
            Yeni
          </span>
        )}
      </div>

      <p className="mt-4 rounded-2xl bg-warm-sand/60 p-4 text-[14.5px] leading-relaxed whitespace-pre-line text-ink/80">
        {r.message}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
        {r.phone && (
          <a
            href={waLink(r.phone, `Merhaba ${r.name}, HAYY Beratung'tan yazıyorum.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-hayy-blue hover:text-hayy-blue-deep"
          >
            <WhatsappLogo size={16} aria-hidden />
            WhatsApp: {r.phone}
          </a>
        )}
        <a
          href={`mailto:${r.email}`}
          className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
        >
          <EnvelopeSimple size={16} aria-hidden />
          {r.email}
        </a>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-ink/10 pt-4">
        {pending && <CircleNotch size={16} className="animate-spin text-muted" aria-hidden />}
        {r.status !== "done" && (
          <button
            type="button"
            onClick={update("done")}
            disabled={pending}
            className="rounded-full bg-hayy-blue px-5 py-2.5 text-[14px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep disabled:opacity-50"
          >
            Yanıtlandı
          </button>
        )}
        {r.status !== "archived" && (
          <button
            type="button"
            onClick={update("archived")}
            disabled={pending}
            className="rounded-full border border-ink/20 px-5 py-2.5 text-[14px] font-semibold text-ink/75 transition-colors hover:border-ink/40 disabled:opacity-50"
          >
            Arşivle
          </button>
        )}
      </div>
    </article>
  );
}
