import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getLang } from "@/lib/i18n/params";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

type Props = { params: Promise<{ lang: string }> };

// Angaben aus dem bisherigen Impressum von hayyberatung.de übernommen.
// Der Name steht hier in der amtlichen Schreibweise (Külcür).
// Deutsch ist rechtsverbindlich, Türkisch und Englisch sind Übersetzungen.
const OWNER = "Serdar Külcür";
const STREET = ["Robert-Bosch-Straße 5B", "63303 Dreieich"];

const T = {
  de: {
    title: "Impressum",
    description: "Anbieterkennzeichnung gemäß § 5 DDG.",
    country: "Deutschland",
    provider: "Angaben gemäß § 5 DDG",
    subtitle: "Paar- und Familienberatung",
    contact: "Kontakt",
    phone: "Telefon",
    email: "E-Mail",
    vat: "Umsatzsteuer",
    vatId: "Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE333229235",
    vatSmall: "Aufgrund des Kleinunternehmerstatus wird gemäß § 19 UStG die Umsatzsteuer in der Rechnung nicht ausgewiesen.",
    editorial: "Inhaltlich verantwortlich gemäß § 18 Abs. 2 MStV",
    mr: "Herr",
    insurance: "Berufshaftpflichtversicherung",
    social: "Social-Media-Profile",
    socialNote: "Dieses Impressum gilt auch für folgende Profile:",
    dispute: "Verbraucherstreitbeilegung",
    disputeText:
      "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
    note: undefined as [string, string] | undefined,
  },
  tr: {
    title: "Künye (Impressum)",
    description: "DDG § 5 uyarınca hizmet sağlayıcı bilgileri.",
    country: "Almanya",
    provider: "DDG § 5 uyarınca bilgiler",
    subtitle: "Çift ve Aile Danışmanlığı",
    contact: "İletişim",
    phone: "Telefon",
    email: "E-posta",
    vat: "Katma değer vergisi",
    vatId: "UStG § 27a uyarınca KDV kimlik numarası: DE333229235",
    vatSmall: "Küçük işletme statüsü nedeniyle UStG § 19 uyarınca faturada KDV gösterilmez.",
    editorial: "MStV § 18 f. 2 uyarınca içerikten sorumlu kişi",
    mr: "Bay",
    insurance: "Mesleki sorumluluk sigortası",
    social: "Sosyal medya profilleri",
    socialNote: "Bu künye aşağıdaki profiller için de geçerlidir:",
    dispute: "Tüketici uyuşmazlıklarının çözümü",
    disputeText:
      "Bir tüketici hakem kurulu önündeki uyuşmazlık çözüm süreçlerine katılmaya istekli değiliz ve yükümlü de değiliz.",
    note: [
      "Bu sayfa, Almanca künyenin bilgilendirme amaçlı çevirisidir. Hukuken yalnızca Almanca metin bağlayıcıdır.",
      "Almanca metni görüntüle",
    ] as [string, string],
  },
  en: {
    title: "Legal Notice (Impressum)",
    description: "Provider identification in accordance with Section 5 DDG.",
    country: "Germany",
    provider: "Information in accordance with Section 5 DDG",
    subtitle: "Couples and family counselling",
    contact: "Contact",
    phone: "Phone",
    email: "Email",
    vat: "VAT",
    vatId: "VAT identification number in accordance with Section 27a UStG: DE333229235",
    vatSmall: "As a small business under Section 19 UStG, no VAT is shown on invoices.",
    editorial: "Responsible for content in accordance with Section 18(2) MStV",
    mr: "Mr",
    insurance: "Professional liability insurance",
    social: "Social media profiles",
    socialNote: "This legal notice also applies to the following profiles:",
    dispute: "Consumer dispute resolution",
    disputeText:
      "We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.",
    note: [
      "This page is a translation of the German legal notice, provided for information only. Only the German version is legally binding.",
      "View the German version",
    ] as [string, string],
  },
} satisfies Record<Locale, unknown>;

type Block = { title: string; lines: React.ReactNode[] };

const linkClass = "text-hayy-blue hover:underline";

function blocks(t: (typeof T)[Locale]): Block[] {
  const address = [...STREET, t.country];
  return [
    { title: t.provider, lines: ["HAYY Psychologische Beratung", t.subtitle, OWNER, ...address] },
    {
      title: t.contact,
      lines: [
        <>
          {t.phone}:{" "}
          <a href={BRAND.phoneHref} className={linkClass}>
            {BRAND.phone}
          </a>
        </>,
        <>
          {t.email}:{" "}
          <a href={`mailto:${BRAND.email}`} className={linkClass}>
            {BRAND.email}
          </a>
        </>,
      ],
    },
    { title: t.vat, lines: [t.vatId, t.vatSmall] },
    { title: t.editorial, lines: [`${t.mr} ${OWNER}`, ...address] },
    { title: t.insurance, lines: ["Allianz Versicherungs-AG", "10900 Berlin"] },
    {
      title: t.social,
      lines: [
        t.socialNote,
        <>
          Instagram:{" "}
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
            instagram.com/hayyberatung
          </a>
        </>,
        <>
          Facebook:{" "}
          <a
            href="https://www.facebook.com/hayy.psikolojikdanismanlik.3"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            facebook.com/hayy.psikolojikdanismanlik.3
          </a>
        </>,
      ],
    },
    { title: t.dispute, lines: [t.disputeText] },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = T[await getLang(params)];
  return { title: `${t.title} | HAYY Beratung`, description: t.description, robots: { index: false } };
}

export default async function ImpressumPage({ params }: Props) {
  const t = T[await getLang(params)];

  return (
    <>
      <PageHeader title={t.title} />

      <section className="px-5 py-14 lg:px-8 lg:py-20">
        {t.note && (
          <p className="mx-auto mb-12 max-w-4xl rounded-2xl bg-sky-mist/50 px-5 py-4 text-[15px] leading-relaxed text-ink/80">
            {t.note[0]}{" "}
            <Link
              href={localizedHref("de", ROUTES.impressum)}
              hrefLang="de"
              className="font-semibold text-hayy-blue underline underline-offset-2"
            >
              {t.note[1]}
            </Link>
          </p>
        )}
        <div className="mx-auto grid max-w-4xl gap-x-16 gap-y-10 md:grid-cols-2">
          {blocks(t).map((b, i) => (
            <Reveal key={b.title} delay={i * 40}>
              <h2 className="text-[13px] font-semibold tracking-wide text-ink uppercase">
                {b.title}
              </h2>
              <div className="mt-3 flex flex-col gap-0.5 text-[15.5px] leading-relaxed text-muted">
                {b.lines.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
