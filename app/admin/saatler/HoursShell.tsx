import Link from "next/link";

/** Schlichter Rahmen der Seite, unabhängig von der übrigen Admin-Navigation. */
export default function HoursShell({ back, children, error }: { back: string; children: React.ReactNode; error?: string | null }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-5 sm:py-10">
      <Link href={back} className="text-[14px] font-medium text-hayy-blue hover:underline">
        ← Panele dön
      </Link>
      <h1 className="display mt-3 text-3xl text-ink">Çalışma saatleri</h1>
      <p className="mt-2 text-[15px] text-muted">Değişiklikler kaydedildiği anda randevu sayfasında geçerli olur.</p>
      {error && <p className="mt-4 rounded-2xl bg-warm-sand px-4 py-3 text-[14px] text-error">{error}</p>}
      <div className="mt-6">{children}</div>
    </main>
  );
}
