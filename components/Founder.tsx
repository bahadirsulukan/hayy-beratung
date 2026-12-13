import Image from "next/image";
import { FOUNDER, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionLink from "./SectionLink";

/**
 * Startseite: Vorstellung des Gründers. Der Link führt direkt zu
 * "Mesleki Yaklaşımım" auf der Seite Hakkımızda.
 *
 * Das Porträt ist absichtlich groß und bekommt die linke, breitere
 * Spalte, damit Serdar Külçür auf der Startseite tatsächlich sichtbar ist.
 */
export default function Founder({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).founder;

  return (
    <section id="hakkimizda" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-16">
        <Reveal className="relative aspect-4/5 overflow-hidden rounded-3xl bg-warm-sand sm:aspect-3/2 lg:aspect-4/5">
          <Image
            src={FOUNDER.photo}
            alt={d.photoAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 460px"
            className="object-cover"
            style={{ objectPosition: FOUNDER.photoPosition }}
          />
        </Reveal>

        <Reveal delay={90}>
          <p className="text-[11px] font-bold tracking-[0.24em] text-hayy-blue uppercase">
            {d.eyebrow}
          </p>
          <h2 className="display mt-4 text-3xl text-ink md:text-4xl lg:text-5xl">{d.heading}</h2>
          <p className="mt-3 text-[15px] text-hayy-blue">{d.role}</p>

          <blockquote className="mt-7 border-l-2 border-hayy-blue-soft pl-6 text-[17px] leading-relaxed text-muted lg:text-lg">
            {d.lead}
          </blockquote>

          <div className="mt-9">
            <SectionLink href={`${localizedHref(lang, ROUTES.about)}#yaklasim`}>{d.link}</SectionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
