import { PRICING, ROUTES } from "@/lib/content";
import { fill } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import PaymentOptions from "./PaymentOptions";

type Props = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ tutar?: string; ref?: string }>;
};

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).payment;
  // Die Seite wird per Link nach der Sitzung verschickt, nicht über Google gesucht.
  return { ...pageMetadata(lang, ROUTES.payment, p.metaTitle, p.metaDescription), robots: { index: false } };
}

/**
 * Zahlungsseite. Serdar Külçür schickt nach der Sitzung einen Link wie
 * /tr/odeme?tutar=180&ref=AB12CD34, dann sind Betrag und Verwendungszweck
 * schon vorbelegt. Ohne Parameter wählt die Person die Gesprächsart selbst.
 */
export default async function PaymentPage({ params, searchParams }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const q = await searchParams;

  const parsed = Number(q.tutar);
  const initialAmount = Number.isFinite(parsed) && parsed > 0 && parsed <= 2000 ? Math.round(parsed * 100) / 100 : null;
  // Nur Buchstaben, Ziffern und Bindestrich: landet im QR-Code und im Verwendungszweck.
  const reference = q.ref?.replace(/[^A-Za-z0-9-]/g, "").slice(0, 20) || null;

  // "online" kostet wie eine Sitzung und wäre hier doppelt.
  const options = PRICING.filter((p) => p.id !== "online").map((p) => ({
    id: p.id,
    label: `${d.pricing.plans[p.id].title} · ${fill(d.booking.minutes, { n: String(p.minutes) })}`,
    amount: p.amount,
  }));

  return (
    <>
      <PageHeader title={d.payment.title} intro={d.payment.intro} />
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <Reveal className="mx-auto max-w-4xl">
          <PaymentOptions t={d.payment} options={options} initialAmount={initialAmount} reference={reference} />
        </Reveal>
      </section>
    </>
  );
}
