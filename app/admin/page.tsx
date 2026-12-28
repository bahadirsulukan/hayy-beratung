import Link from "next/link";
import { headers } from "next/headers";
import { SERVICES } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getDictionary } from "@/lib/i18n";
import type { Appointment, ClientRequest } from "@/lib/admin";
import AppointmentCard from "./AppointmentCard";
import RequestCard from "./RequestCard";
import { signOut } from "./actions";

// Immer frisch: ein gecachter Terminplan wäre hier schlicht falsch.
export const dynamic = "force-dynamic";

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-20">
        <h1 className="display text-3xl text-ink">Yönetim</h1>
        <p className="mt-4 rounded-3xl bg-warm-sand p-6 text-[15px] leading-relaxed text-ink/80">
          Supabase henüz yapılandırılmamış. <code>.env.local</code> dosyasına{" "}
          <code>NEXT_PUBLIC_SUPABASE_URL</code> ve <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
          değerlerini ekledikten sonra bu sayfa randevuları gösterecek.
        </p>
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Eingeloggt heißt nicht berechtigt: Die Daten selbst schützt RLS, hier
  // bekommt ein Konto ohne staff-Eintrag nur eine klare Meldung statt leerer Listen.
  const { data: isStaff } = await supabase.rpc("is_staff");
  if (!isStaff) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-20">
        <h1 className="display text-3xl text-ink">Yönetim</h1>
        <p className="mt-4 rounded-3xl bg-warm-sand p-6 text-[15px] leading-relaxed text-ink/80">
          {user?.email ? <strong className="font-semibold">{user.email}</strong> : "Bu hesap"}{" "}
          için yönetim yetkisi tanımlı değil. Yetki, Supabase SQL Editor&apos;de{" "}
          <code>staff</code> tablosuna eklenerek verilir.
        </p>
        <form action={signOut} className="mt-6">
          <button
            type="submit"
            className="rounded-full border border-ink/20 px-5 py-2.5 text-[14px] font-semibold text-ink/75 transition-colors hover:border-ink/40"
          >
            Çıkış
          </button>
        </form>
      </main>
    );
  }

  // Zahlungslinks zeigen auf die Domain, unter der das Panel gerade läuft.
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "hayy-beratung.vercel.app";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${proto}://${host}`;

  // Service-Titel auf Türkisch, der Adminbereich ist einsprachig.
  const titles = getDictionary("tr").services.items;
  const serviceTitle = (id: string) =>
    SERVICES.some((s) => s.id === id)
      ? titles[id as (typeof SERVICES)[number]["id"]].title
      : id;

  const [pendingRes, upcomingRes, requestsRes] = await Promise.all([
    supabase
      .from("appointments")
      .select("*")
      .eq("status", "pending")
      .order("requested_date", { ascending: true })
      .order("requested_time", { ascending: true }),
    supabase
      .from("appointments")
      .select("*")
      .eq("status", "confirmed")
      .gte("requested_date", today())
      .order("requested_date", { ascending: true })
      .order("requested_time", { ascending: true })
      .limit(30),
    supabase
      .from("requests")
      .select("*")
      .eq("status", "new")
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  const pending = (pendingRes.data ?? []) as Appointment[];
  const upcoming = (upcomingRes.data ?? []) as Appointment[];
  const requests = (requestsRes.data ?? []) as ClientRequest[];

  const loadError = pendingRes.error ?? upcomingRes.error ?? requestsRes.error;

  return (
    <main className="mx-auto max-w-4xl px-5 py-10 lg:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="display text-3xl text-ink lg:text-4xl">Yönetim</h1>
          {user?.email && <p className="mt-1.5 text-[14px] text-muted">{user.email}</p>}
          {/* Allgemeiner Link ohne Betrag, z. B. für Barzahler, die doch überweisen möchten. */}
          <p className="mt-1.5 text-[14px] text-muted">
            Genel ödeme linki:{" "}
            <a href={`${origin}/tr/odeme`} target="_blank" rel="noopener noreferrer" className="font-semibold text-hayy-blue underline underline-offset-2">
              {origin.replace(/^https?:\/\//, "")}/tr/odeme
            </a>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/saatler"
            className="rounded-full bg-hayy-blue px-5 py-2.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            Çalışma saatleri
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-full border border-ink/20 px-5 py-2.5 text-[14px] font-semibold text-ink/75 transition-colors hover:border-ink/40"
            >
              Çıkış
            </button>
          </form>
        </div>
      </header>

      {loadError && (
        <p role="alert" className="mt-6 rounded-2xl bg-warm-sand p-4 text-[14.5px] text-ink/80">
          Veriler okunamadı: {loadError.message}. Veritabanı şemasının güncel olduğundan emin olun.
        </p>
      )}

      <Section title="Bekleyen randevular" count={pending.length} empty="Bekleyen randevu yok.">
        {pending.map((a) => (
          <AppointmentCard key={a.id} appointment={a} serviceTitle={serviceTitle(a.service_type)} origin={origin} />
        ))}
      </Section>

      <Section title="Yeni talepler" count={requests.length} empty="Yeni talep yok.">
        {requests.map((r) => (
          <RequestCard key={r.id} request={r} />
        ))}
      </Section>

      <Section
        title="Yaklaşan onaylı randevular"
        count={upcoming.length}
        empty="Yaklaşan randevu yok."
      >
        {upcoming.map((a) => (
          <AppointmentCard key={a.id} appointment={a} serviceTitle={serviceTitle(a.service_type)} origin={origin} />
        ))}
      </Section>
    </main>
  );
}

function Section({
  title,
  count,
  empty,
  children,
}: {
  title: string;
  count: number;
  empty: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="display text-2xl text-ink">
        {title}
        {count > 0 && <span className="ml-2.5 text-[16px] text-muted tabular-nums">{count}</span>}
      </h2>
      {count === 0 ? (
        <p className="mt-4 rounded-3xl border border-dashed border-ink/15 p-6 text-[14.5px] text-muted">
          {empty}
        </p>
      ) : (
        <div className="mt-4 flex flex-col gap-4">{children}</div>
      )}
    </section>
  );
}
