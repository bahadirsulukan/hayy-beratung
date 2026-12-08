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
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="text-[11px] font-bold tracking-[0.24em] text-hayy-blue uppercase">
            {d.eyebrow}
          </p>
          <h2 className="display mt-4 text-3xl text-ink md:text-4xl lg:text-5xl">{d.heading}</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PRICING.map((plan, i) => {
            const p = d.plans[plan.id];
            return (
              <Reveal
                key={plan.id}
                as="article"
                delay={i * 90}
                className={`relative flex flex-col rounded-3xl bg-white p-7 lg:p-8 ${
                  plan.featured ? "border-2 border-hayy-blue" : "border border-ink/8"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-hayy-blue px-3.5 py-1 text-[11.5px] font-semibold tracking-wide text-cream">
                    {d.recommended}
                  </span>
                )}

                <h3 className="display text-[22px] text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[14.5px] text-muted">{p.duration}</p>
                <p className="display mt-5 text-[42px] leading-none text-hayy-blue">{plan.price}</p>

                {/* Die reine Sitzung braucht keine Aufzählung, der Preis und
                    die Dauer sagen alles. */}
                {p.items.length > 0 && (
                  <ul className="mt-7 flex flex-col gap-3">
                    {p.items.map((item) => (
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

        {/* Erstgespräch: empfohlen, nicht Pflicht. */}
        <Reveal className="mt-8 rounded-3xl border border-hayy-blue/20 bg-sky-mist/40 p-7 lg:p-8">
          <h3 className="display text-[21px] text-ink lg:text-2xl">{d.firstSession.title}</h3>
          <p className="mt-3.5 max-w-[72ch] text-[16px] leading-relaxed text-muted">
            {d.firstSession.text}
          </p>
        </Reveal>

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
