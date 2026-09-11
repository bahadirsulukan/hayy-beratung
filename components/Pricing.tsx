import { Check } from "@phosphor-icons/react/dist/ssr";
import { PRICING, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionLink from "./SectionLink";

export default function Pricing({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).pricing;

  return (
    <section id="ucretler" className="bg-warm-sand/60 px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="text-[11px] font-bold tracking-[0.24em] text-hayy-blue uppercase">{d.eyebrow}</p>
          <h2 className="display mt-4 text-3xl text-ink md:text-4xl lg:text-5xl">{d.heading}</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {PRICING.map((plan, i) => {
            const p = d.plans[plan.id];
            return (
              <Reveal
                key={plan.id}
                as="article"
                delay={i * 90}
                className={`rounded-3xl bg-white p-8 lg:p-10 ${
                  plan.featured ? "border-2 border-hayy-blue" : "border border-ink/8"
                }`}
              >
                <h3 className="display text-2xl text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[14.5px] text-muted">{p.duration}</p>
                <p className="display mt-6 text-5xl text-hayy-blue">{plan.price}</p>
                <ul className="mt-8 flex flex-col gap-3.5">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-sage" aria-hidden />
                      <span className="text-[15px] leading-relaxed text-ink/75">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8 text-center">
          <p className="mx-auto max-w-[60ch] text-[14.5px] leading-relaxed text-muted">{d.note}</p>
          <div className="mt-6">
            <SectionLink href={localizedHref(lang, ROUTES.pricing)}>{d.link}</SectionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
