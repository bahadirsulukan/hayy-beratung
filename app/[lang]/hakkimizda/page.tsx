import Image from "next/image";
import { ArrowUpRight, Check } from "@phosphor-icons/react/dist/ssr";
import { FOUNDER, PEDAGOGUE, ROUTES } from "@/lib/content";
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
  const a = d.about;

  return (
    <>
      <PageHeader title={d.pages.about.title} />

      {/* Gründer: Porträt links, bleibt beim Scrollen stehen, damit das
          Foto während der ganzen Botschaft sichtbar ist. */}
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal className="relative aspect-4/5 overflow-hidden rounded-3xl bg-warm-sand">
              <Image
                src={FOUNDER.photo}
                alt={d.founder.photoAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover"
                style={{ objectPosition: FOUNDER.photoPosition }}
              />
            </Reveal>

            <Reveal delay={80} className="mt-6">
              <h2 className="display text-3xl text-ink lg:text-4xl">{FOUNDER.name}</h2>
              <p className="mt-2.5 text-[15px] text-hayy-blue">{d.founder.role}</p>
            </Reveal>
          </div>

          <div>
            {/* Ziel des Links "Mesleki yaklaşımımı keşfedin" auf der Startseite. */}
            <Reveal id="yaklasim" className="scroll-mt-28">
              <h3 className="display text-2xl text-ink lg:text-[28px]">{a.messageHeading}</h3>
              <div className="mt-6 flex flex-col gap-5">
                {a.message.map((paragraph) => (
                  <p key={paragraph} className="max-w-[62ch] text-[16.5px] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="display mt-7 text-[19px] text-ink">{a.signature}</p>
            </Reveal>

            <Reveal
              delay={70}
              className="mt-10 rounded-3xl border border-ink/10 bg-warm-sand/40 p-7 lg:p-8"
            >
              <ul className="flex flex-col gap-3">
                {a.founderCredentials.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <Check size={17} weight="bold" className="mt-1 shrink-0 text-sage" aria-hidden />
                    <span className="text-[15.5px] leading-relaxed text-ink/80">{c}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-ink/10 pt-6 text-[15.5px] leading-relaxed text-muted">
                {a.founderBio}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pädagogin: kleiner, eigenständiger Abschnitt. */}
      <section className="border-t border-ink/8 px-5 py-12 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal
            as="article"
            className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left lg:gap-10"
          >
            <div className="relative size-28 shrink-0 overflow-hidden rounded-full bg-warm-sand lg:size-32">
              <Image
                src={PEDAGOGUE.photo}
                alt={a.pedagogue.photoAlt}
                fill
                sizes="128px"
                className="object-cover"
                style={{ objectPosition: PEDAGOGUE.photoPosition }}
              />
            </div>
            <div>
              <h2 className="display text-2xl text-ink md:text-[28px]">{a.pedagogue.name}</h2>
              <p className="mt-1.5 text-[15.5px] text-hayy-blue">{a.pedagogue.role}</p>
              <p className="mt-5 max-w-[68ch] text-[15.5px] leading-relaxed text-muted">{a.pedagogue.bio}</p>
              <a
                href={PEDAGOGUE.website}
                target="_blank"
                rel="noopener"
                className="mt-6 inline-flex items-center gap-2 rounded-full border-[1.5px] border-hayy-blue px-5 py-2.5 text-[14.5px] font-medium text-hayy-blue transition-colors hover:bg-hayy-blue hover:text-cream"
              >
                {a.pedagogue.link}
                <ArrowUpRight size={16} weight="bold" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mitgliedschaften und Kooperationen */}
      <section className="border-t border-ink/8 bg-warm-sand/40 px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="display text-3xl text-ink md:text-4xl">{a.partnersHeading}</h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {a.partners.map((p, i) => (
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
