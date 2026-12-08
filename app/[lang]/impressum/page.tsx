import type { Metadata } from "next";
import { BRAND } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Impressum | HAYY Beratung",
  description: "Anbieterkennzeichnung gemäß § 5 DDG.",
  robots: { index: false },
};

// Angaben aus dem bisherigen Impressum von hayyberatung.de übernommen.
// Der Name steht hier in der amtlichen Schreibweise (Külcür).
const OWNER = "Serdar Külcür";
const ADDRESS = ["Robert-Bosch-Straße 5B", "63303 Dreieich", "Deutschland"];

type Block = { title: string; lines: React.ReactNode[] };

const BLOCKS: Block[] = [
  {
    title: "Angaben gemäß § 5 DDG",
    lines: ["HAYY Psychologische Beratung", "Paar- und Familienberatung", OWNER, ...ADDRESS],
  },
  {
    title: "Kontakt",
    lines: [
      <>
        Telefon:{" "}
        <a href={BRAND.phoneHref} className="text-hayy-blue hover:underline">
          {BRAND.phone}
        </a>
      </>,
      <>
        E-Mail:{" "}
        <a href={`mailto:${BRAND.email}`} className="text-hayy-blue hover:underline">
          {BRAND.email}
        </a>
      </>,
    ],
  },
  {
    title: "Umsatzsteuer",
    lines: [
      "Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE333229235",
      "Aufgrund des Kleinunternehmerstatus wird gemäß § 19 UStG die Umsatzsteuer in der Rechnung nicht ausgewiesen.",
    ],
  },
  {
    title: "Inhaltlich verantwortlich gemäß § 18 Abs. 2 MStV",
    lines: [`Herr ${OWNER}`, ...ADDRESS],
  },
  {
    title: "Berufshaftpflichtversicherung",
    lines: ["Allianz Versicherungs-AG", "10900 Berlin"],
  },
  {
    title: "Social-Media-Profile",
    lines: [
      "Dieses Impressum gilt auch für folgende Profile:",
      <>
        Instagram:{" "}
        <a
          href={BRAND.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="text-hayy-blue hover:underline"
        >
          instagram.com/hayyberatung
        </a>
      </>,
      <>
        Facebook:{" "}
        <a
          href="https://www.facebook.com/hayy.psikolojikdanismanlik.3"
          target="_blank"
          rel="noopener noreferrer"
          className="text-hayy-blue hover:underline"
        >
          facebook.com/hayy.psikolojikdanismanlik.3
        </a>
      </>,
    ],
  },
  {
    title: "Verbraucherstreitbeilegung",
    lines: [
      "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
    ],
  },
];

export default function ImpressumPage() {
  return (
    <>
      <PageHeader title="Impressum" />

      <section className="px-5 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-4xl gap-x-16 gap-y-10 md:grid-cols-2">
          {BLOCKS.map((b, i) => (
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
