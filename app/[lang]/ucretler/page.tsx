import { Check } from "@phosphor-icons/react/dist/ssr";
import { PRICING, ROUTES } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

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
            {PRICING.map((plan, i) => {
              const t = d.pricing.plans[plan.id];
              return (
                <Reveal
                  as="article"
                  key={plan.id}
                  delay={i * 80}
                  className={`relative flex flex-col rounded-3xl bg-white p-7 lg:p-8 ${
                    plan.featured ? "border-2 border-hayy-blue" : "border border-ink/8"
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-7 rounded-full bg-hayy-blue px-3.5 py-1 text-[11.5px] font-semibold tracking-wide text-cream">
                      {d.pricing.recommended}
                    </span>
                  )}

                  <h2 className="display text-[22px] text-ink">{t.title}</h2>
                  <p className="mt-1.5 text-[14.5px] text-muted">{t.duration}</p>
                  <p className="display mt-5 text-[42px] leading-none text-hayy-blue">
                    {plan.price}
                  </p>

                  {t.items.length > 0 && (
                    <ul className="mt-7 flex flex-col gap-3">
                      {t.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Check
                            size={17}
                            weight="bold"
                            className="mt-1 shrink-0 text-sage"
                            aria-hidden
                          />
                          <span className="text-[14.5px] leading-relaxed text-ink/75">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              );
            })}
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
        </div>
      </section>

      <CtaBand lang={lang} title={p.ctaTitle} text={p.ctaText} />
    </>
  );
}
