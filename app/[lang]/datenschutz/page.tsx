import type { Metadata } from "next";
import { BRAND } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | HAYY Beratung",
  description: "Informationen zur Verarbeitung personenbezogener Daten nach DSGVO.",
  robots: { index: false },
};

const SECTIONS = [
  {
    title: "Verantwortlicher",
    text: `Verantwortlich für die Datenverarbeitung auf dieser Website ist Serdar Külçür, HAYY Psikolojik Danışmanlık. Sie erreichen uns unter ${BRAND.email} oder ${BRAND.phone}.`,
  },
  {
    title: "Server-Logfiles",
    text: "Beim Aufruf der Website werden technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit des Zugriffs sowie der verwendete Browser verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, unser berechtigtes Interesse am sicheren Betrieb der Website.",
  },
  {
    title: "Kontaktaufnahme",
    text: "Wenn Sie uns per E-Mail, Telefon oder WhatsApp kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Daten werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind.",
  },
  {
    title: "WhatsApp",
    text: "Für die Kontaktaufnahme über WhatsApp gelten zusätzlich die Datenschutzbestimmungen von WhatsApp Ireland Limited. Wenn Sie diese Übermittlung vermeiden möchten, nutzen Sie bitte E-Mail oder Telefon.",
  },
  {
    title: "Google Maps",
    text: "Auf der Kontaktseite binden wir Kartenmaterial von Google Maps ein. Beim Laden der Karte wird Ihre IP-Adresse an Google übertragen. Anbieter ist Google Ireland Limited.",
  },
  {
    title: "Besondere Kategorien personenbezogener Daten",
    text: "Im Rahmen der Beratung können Gesundheitsdaten im Sinne von Art. 9 DSGVO anfallen. Diese verarbeiten wir ausschließlich auf Grundlage Ihrer ausdrücklichen Einwilligung und unterliegen zusätzlich der beruflichen Schweigepflicht.",
  },
  {
    title: "Ihre Rechte",
    text: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Zudem steht Ihnen ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu.",
  },
];

export default function DatenschutzPage() {
  return (
    <>
      <PageHeader
        title="Datenschutzerklärung"
        intro="Informationen zur Verarbeitung Ihrer personenbezogenen Daten gemäß Art. 13 und 14 DSGVO."
      />

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl">
          <Reveal className="rounded-3xl border border-hayy-blue/30 bg-sky-mist/40 p-6">
            <p className="text-[14.5px] leading-relaxed text-ink/80">
              <strong className="font-semibold">Entwurf.</strong> Dieser Text ist
              eine Vorlage und ersetzt keine Rechtsberatung. Vor der
              Veröffentlichung muss er an die tatsächlich eingesetzten Dienste
              angepasst und anwaltlich geprüft werden.
            </p>
          </Reveal>

          <div className="mt-12 flex flex-col gap-10">
            {SECTIONS.map((s, i) => (
              <Reveal key={s.title} delay={i * 50}>
                <h2 className="display text-2xl text-ink">{s.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">
                  {s.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
