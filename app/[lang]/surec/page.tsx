import Image from "next/image";
import { PROCESS_STEPS, ROUTES } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).pages.process;
  return pageMetadata(lang, ROUTES.process, p.metaTitle, p.metaDescription);
}

export default async function ProcessPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const p = d.pages.process;

  return (
    <>
      <PageHeader title={p.title} />

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_420px] lg:gap-16">
          <ol className="flex flex-col">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal
                as="li"
                key={step}
                delay={i * 70}
                className="relative border-l border-hayy-blue-soft pb-12 pl-8 last:border-transparent last:pb-0"
              >
                <span className="absolute top-0 -left-6 flex h-12 w-12 items-center justify-center rounded-full bg-hayy-blue text-[15px] font-semibold text-cream">
                  {step}
                </span>
                <h2 className="display text-2xl text-ink lg:text-[28px]">{d.process.steps[i].title}</h2>
                <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-muted">{d.process.steps[i].text}</p>
                {/* Zusatz nur auf der Unterseite; die Startseite zeigt die Kurzfassung. */}
                {d.process.steps[i].note && (
                  <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-muted">
                    {d.process.steps[i].note}
                  </p>
                )}
              </Reveal>
            ))}
          </ol>

          <Reveal className="relative h-72 overflow-hidden rounded-3xl lg:sticky lg:top-28 lg:h-[520px]">
            <Image src="/images/site/yas.jpg" alt={p.imageAlt} fill sizes="(max-width: 1024px) 100vw, 420px" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ink/8 bg-warm-sand/40 px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="display text-3xl text-ink md:text-4xl">{p.faqHeading}</h2>
          </Reveal>

          <dl className="mt-10 flex flex-col gap-8">
            {d.process.details.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <dt className="display text-[21px] text-ink">{item.title}</dt>
                <dd className="mt-2.5 text-[16px] leading-relaxed text-muted">{item.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
