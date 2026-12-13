import { Plant, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionLink from "./SectionLink";

/** "Neden HAYY Beratung?": Haltung links, zwei Versprechen rechts. */
const BENEFIT_ICONS = [ShieldCheck, Plant];
export default function WhyUs({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).whyUs;

  return (
    <section className="border-y border-ink/8 bg-warm-sand/40 px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <p className="text-[11px] font-bold tracking-[0.24em] text-hayy-blue uppercase">
            {d.eyebrow}
          </p>
          <h2 className="display mt-4 max-w-[22ch] text-3xl text-ink md:text-4xl">{d.heading}</h2>
          <div className="mt-6 flex max-w-[56ch] flex-col gap-4 text-[16.5px] leading-relaxed text-muted">
            {d.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8">
            <SectionLink href={localizedHref(lang, ROUTES.about)}>{d.link}</SectionLink>
          </div>
        </Reveal>

        <div className="flex flex-col gap-5">
          {d.benefits.map((b, i) => {
            const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
            return (
            <Reveal
              as="article"
              key={b.title}
              delay={i * 90}
              className="rounded-3xl border border-ink/8 bg-white p-7 lg:p-8"
            >
              <Icon size={26} weight="light" className="text-hayy-blue" aria-hidden />
              <h3 className="display mt-4 text-[21px] text-ink lg:text-2xl">{b.title}</h3>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-muted">{b.text}</p>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
