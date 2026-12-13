import Link from "next/link";
import { CreditCard } from "@phosphor-icons/react/dist/ssr";
import { PAYMENT_READY, PRICING, PRICING_CARDS, ROUTES } from "@/lib/content";
import { fill, localizedHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import PriceCard from "@/components/PriceCard";

const PRICE_BY_ID = Object.fromEntries(PRICING.map((p) => [p.id, p])) as Record<
  (typeof PRICING)[number]["id"],
  (typeof PRICING)[number]
>;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).pages.pricing;
  return pageMetadata(lang, ROUTES.pricing, p.metaTitle, p.metaDescription);
}

export default async function PricingPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const p = d.pages.pricing;

  return (
    <>
      <PageHeader title={d.pricing.heading} />

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-5 md:grid-cols-3">
            {PRICING_CARDS.map((card, i) => (
              <Reveal key={card.ids.join("-")} delay={i * 80}>
                <PriceCard
                  featured={card.featured}
                  badge={d.pricing.recommended}
                  toggleLabel={d.pricing.durationToggle}
                  variants={card.ids.map((id) => {
                    const plan = PRICE_BY_ID[id];
                    const t = d.pricing.plans[id];
                    return {
                      id,
                      label: fill(d.pricing.minutesShort, {
                        n: String(plan.minutes),
                      }),
                      title: t.title,
                      duration: t.duration,
                      price: plan.price,
                      items: t.items,
                    };
                  })}
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 rounded-3xl border border-hayy-blue/20 bg-sky-mist/40 p-7 lg:p-8">
            <h2 className="display text-[21px] text-ink lg:text-2xl">
              {d.pricing.firstSession.title}
            </h2>
            <p className="mt-3.5 max-w-[72ch] text-[16px] leading-relaxed text-muted">
              {d.pricing.firstSession.text}
            </p>
          </Reveal>

          <dl className="mt-16 flex flex-col gap-8">
            {d.pricing.notes.map((note, i) => (
              <Reveal key={note.title} delay={i * 70}>
                <dt className="display text-[21px] text-ink">{note.title}</dt>
                <dd className="mt-2.5 max-w-[62ch] text-[16px] leading-relaxed text-muted">
                  {note.text}
                </dd>
              </Reveal>
            ))}
          </dl>

          {/* Weg zur Zahlungsseite: PayPal, Überweisung per QR-Code, IBAN. */}
          {PAYMENT_READY && (
            <Reveal className="mt-12">
              <Link
                href={localizedHref(lang, ROUTES.payment)}
                className="inline-flex items-center gap-2 rounded-full bg-hayy-blue px-7 py-3.5 text-[15px] font-semibold text-cream transition-colors hover:bg-hayy-blue-deep"
              >
                <CreditCard size={18} aria-hidden />
                {d.payment.link}
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      <CtaBand lang={lang} title={p.ctaTitle} text={p.ctaText} />
    </>
  );
}
