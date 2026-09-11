import Image from "next/image";
import { TEAM, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionLink from "./SectionLink";

export default function Team({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).team;

  return (
    <section id="hakkimizda" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-[20ch] text-3xl text-ink md:text-4xl lg:text-5xl">{d.heading}</h2>
          <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-muted">{d.intro}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {TEAM.map((person, i) => {
            const m = d.members[person.key];
            return (
              <Reveal
                key={person.key}
                as="article"
                delay={i * 90}
                className="overflow-hidden rounded-3xl border border-ink/8 bg-white"
              >
                {/* Porträts sind auf das Gesicht zugeschnitten, daher reicht ein
                    Querformat-Ausschnitt für Kopf und Schultern. */}
                <div className="relative h-80 bg-warm-sand sm:h-96">
                  <Image
                    src={person.photo}
                    alt={`${person.name}, ${m.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    style={{ objectPosition: person.photoPosition }}
                  />
                </div>

                <div className="p-7 lg:p-9">
                  <h3 className="display text-2xl text-ink lg:text-[28px]">{person.name}</h3>
                  <p className="mt-2 text-[14.5px] text-hayy-blue">{m.role}</p>
                  <p className="mt-5 text-[15px] leading-relaxed text-muted">{m.bio}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {m.credentials.map((c) => (
                      <li key={c} className="rounded-full bg-sky-mist/70 px-3.5 py-1.5 text-[13px] text-hayy-blue-deep">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10">
          <SectionLink href={localizedHref(lang, ROUTES.about)}>{d.link}</SectionLink>
        </Reveal>
      </div>
    </section>
  );
}
