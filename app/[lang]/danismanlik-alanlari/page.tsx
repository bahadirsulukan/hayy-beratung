import Image from "next/image";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { SERVICES, ROUTES } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { SERVICE_ICONS } from "@/components/Services";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).pages.services;
  return pageMetadata(lang, ROUTES.services, p.metaTitle, p.metaDescription);
}

export default async function ServicesPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const p = d.pages.services;

  return (
    <>
      <PageHeader title={p.title} intro={p.intro} />

      <div className="px-5 lg:px-8">
        <div className="mx-auto max-w-5xl divide-y divide-ink/10">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            const t = d.services.items[service.id];
            return (
              <Reveal as="article" key={service.id} id={service.id} className="scroll-mt-28 py-16 lg:py-20">
                <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
                  <div>
                    <Icon size={30} weight="light" className="text-hayy-blue" aria-hidden />
                    <h2 className="display mt-5 text-3xl text-ink lg:text-4xl">{t.title}</h2>
                    <p className="mt-5 text-[16px] leading-relaxed text-muted">{t.detail}</p>
                  </div>

                  <div>
                    {service.image && (
                      <div className="relative mb-8 h-56 overflow-hidden rounded-3xl">
                        <Image src={service.image} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                      </div>
                    )}
                    <div className="rounded-3xl bg-warm-sand/50 p-7 lg:p-8">
                      <h3 className="text-[13px] font-semibold tracking-wide text-ink">{p.forWhom}</h3>
                      <ul className="mt-5 flex flex-col gap-3">
                        {t.forWhom.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <Check size={17} weight="bold" className="mt-1 shrink-0 text-sage" aria-hidden />
                            <span className="text-[15px] leading-relaxed text-ink/75">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <div className="px-5 pb-20 lg:px-8">
        <Reveal className="mx-auto max-w-5xl rounded-3xl border border-ink/10 p-7 lg:p-8">
          <p className="text-[14.5px] leading-relaxed text-muted">{d.legalNote}</p>
        </Reveal>
      </div>

      <CtaBand lang={lang} />
    </>
  );
}
