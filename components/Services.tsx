import Image from "next/image";
import { UsersFour, Baby, Briefcase, Leaf, Person, Spiral } from "@phosphor-icons/react/dist/ssr";
import { SERVICES, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionLink from "./SectionLink";

export const SERVICE_ICONS = {
  couple: UsersFour,
  child: Baby,
  briefcase: Briefcase,
  leaf: Leaf,
  person: Person,
  spiral: Spiral,
} as const;

export default function Services({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).services;

  return (
    <section id="alanlar" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-[11px] font-bold tracking-[0.24em] text-hayy-blue uppercase">{d.eyebrow}</p>
          <h2 className="display mt-4 max-w-[16ch] text-3xl text-ink md:text-4xl lg:text-5xl">{d.heading}</h2>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[service.icon];
            const t = d.items[service.id];

            return (
              <Reveal
                key={service.id}
                as="article"
                delay={(i % 3) * 70}
                className={`${service.span} overflow-hidden rounded-3xl border border-ink/8 ${
                  service.tinted ? "bg-warm-sand" : "bg-white"
                }`}
              >
                {service.image && (
                  <div className="relative h-44 w-full lg:h-52">
                    <Image src={service.image} alt="" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
                  </div>
                )}

                <div className="p-7 lg:p-8">
                  <Icon size={26} weight="light" className="text-hayy-blue" aria-hidden />
                  <h3 className="display mt-4 text-[22px] text-ink lg:text-2xl">{t.title}</h3>
                  <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-muted">{t.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10">
          <SectionLink href={localizedHref(lang, ROUTES.services)}>{d.link}</SectionLink>
        </Reveal>
      </div>
    </section>
  );
}
