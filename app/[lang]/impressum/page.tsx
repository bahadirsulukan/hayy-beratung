import type { Metadata } from "next";
import { BRAND, LOCATIONS } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Impressum | HAYY Beratung",
  description: "Anbieterkennzeichnung gemäß § 5 DDG.",
  robots: { index: false },
};

export default function ImpressumPage() {
  return (
    <>
      <PageHeader
        title="Impressum"
        intro="Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)."
      />

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl">
          <Reveal className="rounded-3xl border border-hayy-blue/30 bg-sky-mist/40 p-6">
            <p className="text-[14.5px] leading-relaxed text-ink/80">
              <strong className="font-semibold">Entwurf.</strong> Diese Seite ist
              ein Platzhalter und muss vor der Veröffentlichung mit den
              verbindlichen Angaben des Betreibers ergänzt und anwaltlich geprüft
              werden. Es fehlen insbesondere Rechtsform, Umsatzsteuer-ID,
              Berufsbezeichnung, zuständige Aufsichtsbehörde und die
              Berufshaftpflichtversicherung.
            </p>
          </Reveal>

          <div className="mt-12 flex flex-col gap-10">
            <Reveal>
              <h2 className="display text-2xl text-ink">Diensteanbieter</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">
                Serdar Külçür
                <br />
                HAYY Psikolojik Danışmanlık
                <br />
                {LOCATIONS[0].street}
                <br />
                {LOCATIONS[0].zip}
                <br />
                Deutschland
              </p>
            </Reveal>

            <Reveal>
              <h2 className="display text-2xl text-ink">Kontakt</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">
                Telefon: {BRAND.phone}
                <br />
                E-Mail: {BRAND.email}
              </p>
            </Reveal>

            <Reveal>
              <h2 className="display text-2xl text-ink">
                Verantwortlich für den Inhalt
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">
                Serdar Külçür, Anschrift wie oben.
              </p>
            </Reveal>

            <Reveal>
              <h2 className="display text-2xl text-ink">Streitbeilegung</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">
                Wir sind nicht bereit und nicht verpflichtet, an
                Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
