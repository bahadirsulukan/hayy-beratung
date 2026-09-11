import Image from "next/image";
import { TEAM, ROUTES } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).pages.about;
  return pageMetadata(lang, ROUTES.about, p.metaTitle, p.metaDescription);
}

export default async function AboutPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);

  return (
    <>
      <PageHeader title={d.team.heading} intro={d.about.intro} />

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto flex max-w-5xl flex-col gap-16 lg:gap-24">
          {TEAM.map((person, i) => {
            const m = d.team.members[person.key];
            return (
              <Reveal
                as="article"
                key={person.key}
                // Spaltenbreiten mit der Reihenfolge spiegeln, sonst landet der
                // Text der zweiten Person in der schmalen 280px-Spalte.
                className={`grid gap-8 lg:gap-12 ${
                  i % 2 === 1 ? "lg:grid-cols-[1fr_280px]" : "lg:grid-cols-[280px_1fr]"
                }`}
              >
                <div
                  className={`relative h-96 overflow-hidden rounded-3xl bg-warm-sand lg:h-[360px] ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={person.photo}
                    alt={`${person.name}, ${m.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 280px"
                    className="object-cover"
                    style={{ objectPosition: person.photoPosition }}
                  />
                </div>

                <div>
                  <h2 className="display text-3xl text-ink lg:text-4xl">{person.name}</h2>
                  <p className="mt-2.5 text-[15px] text-hayy-blue">{m.role}</p>
                  <p className="mt-6 max-w-[58ch] text-[16px] leading-relaxed text-muted">{m.bio}</p>
                  <ul className="mt-7 flex flex-wrap gap-2">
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
      </section>

      <section className="border-t border-ink/8 bg-warm-sand/40 px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="display text-3xl text-ink md:text-4xl">{d.about.partnersHeading}</h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {d.about.partners.map((p, i) => (
              <Reveal as="article" key={p.name} delay={i * 80} className="rounded-3xl bg-white p-7 lg:p-8">
                <h3 className="display text-2xl text-hayy-blue">{p.name}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink/70">{p.full}</p>
                <p className="mt-5 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 rounded-3xl border border-ink/10 p-7 lg:p-8">
            <p className="text-[14.5px] leading-relaxed text-muted">{d.legalNote}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
