import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getLang } from "@/lib/i18n/params";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import type { Chapter } from "@/lib/legal/privacy-types";
import { CHAPTERS_DE } from "@/lib/legal/privacy.de";
import { CHAPTERS_TR } from "@/lib/legal/privacy.tr";
import { CHAPTERS_EN } from "@/lib/legal/privacy.en";

type Props = { params: Promise<{ lang: string }> };

// Deutsch ist rechtsverbindlich, Türkisch und Englisch sind Übersetzungen.
const PRIVACY: Record<Locale, { title: string; description: string; stand: string; chapters: Chapter[]; note?: [string, string] }> = {
  de: {
    title: "Datenschutzerklärung",
    description: "Informationen zur Verarbeitung personenbezogener Daten nach DSGVO.",
    stand: "Stand: Dezember 2026",
    chapters: CHAPTERS_DE,
  },
  tr: {
    title: "Gizlilik Bildirimi",
    description: "Kişisel verilerin DSGVO kapsamında işlenmesine ilişkin bilgiler.",
    stand: "Güncelleme: Aralık 2026",
    chapters: CHAPTERS_TR,
    note: [
      "Bu metin, Almanca gizlilik bildiriminin bilgilendirme amaçlı çevirisidir. Hukuken yalnızca Almanca metin bağlayıcıdır.",
      "Almanca metni görüntüle",
    ],
  },
  en: {
    title: "Privacy Policy",
    description: "Information on the processing of personal data under the GDPR.",
    stand: "Last updated: December 2026",
    chapters: CHAPTERS_EN,
    note: [
      "This is a translation of the German privacy policy, provided for information only. Only the German version is legally binding.",
      "View the German version",
    ],
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = PRIVACY[await getLang(params)];
  return { title: `${p.title} | HAYY Beratung`, description: p.description, robots: { index: false } };
}

export default async function DatenschutzPage({ params }: Props) {
  const p = PRIVACY[await getLang(params)];

  return (
    <>
      <PageHeader title={p.title} />

      <section className="px-5 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto flex max-w-3xl flex-col gap-14">
          {p.note && (
            <p className="rounded-2xl bg-sky-mist/50 px-5 py-4 text-[15px] leading-relaxed text-ink/80">
              {p.note[0]}{" "}
              <Link
                href={localizedHref("de", ROUTES.privacy)}
                hrefLang="de"
                className="font-semibold text-hayy-blue underline underline-offset-2"
              >
                {p.note[1]}
              </Link>
            </p>
          )}
          {p.chapters.map((c) => (
            <div key={c.title}>
              <Reveal>
                <h2 className="display border-b border-ink/10 pb-3 text-2xl text-ink md:text-[28px]">
                  {c.title}
                </h2>
              </Reveal>
              <div className="mt-7 flex flex-col gap-8">
                {c.sections.map((s) => (
                  <Reveal key={s.title}>
                    <h3 className="text-[16.5px] font-semibold text-ink">{s.title}</h3>
                    <div className="mt-2.5 flex flex-col gap-3 text-[15.5px] leading-relaxed text-muted">
                      {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                      {s.list && (
                        <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-hayy-blue/60">
                          {s.list.map((li) => (
                            <li key={li}>{li}</li>
                          ))}
                        </ul>
                      )}
                      {s.after?.map((p) => <p key={p}>{p}</p>)}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
          <p className="text-[13.5px] text-muted">{p.stand}</p>
        </div>
      </section>
    </>
  );
}
