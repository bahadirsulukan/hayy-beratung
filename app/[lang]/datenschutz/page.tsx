import type { Metadata } from "next";
import { BRAND } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | HAYY Beratung",
  description: "Informationen zur Verarbeitung personenbezogener Daten nach DSGVO.",
  robots: { index: false },
};

// Grundlage ist die bisherige Datenschutzerklärung von hayyberatung.de.
// Angepasst an das, was diese Website tatsächlich tut: keine Analyse-Tools,
// Schriften lokal ausgeliefert, Google Maps erst nach Einwilligung,
// Anfragen werden bei Supabase gespeichert.

type Section = { title: string; paragraphs?: string[]; list?: string[]; after?: string[] };
type Chapter = { title: string; sections: Section[] };

const CHAPTERS: Chapter[] = [
  {
    title: "1. Datenschutz auf einen Blick",
    sections: [
      {
        title: "Allgemeine Hinweise",
        paragraphs: [
          "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen entnehmen Sie der nachfolgenden Datenschutzerklärung.",
        ],
      },
      {
        title: "Wer ist verantwortlich für die Datenerfassung auf dieser Website?",
        paragraphs: [
          "Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten finden Sie im Abschnitt „Hinweis zur verantwortlichen Stelle“ sowie im Impressum.",
        ],
      },
      {
        title: "Wie erfassen wir Ihre Daten?",
        paragraphs: [
          "Ihre Daten werden zum einen dadurch erhoben, dass Sie sie uns mitteilen, zum Beispiel über das Anfrage- oder Terminformular.",
          "Andere Daten werden beim Besuch der Website automatisch durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten wie Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs.",
        ],
      },
      {
        title: "Wofür nutzen wir Ihre Daten?",
        paragraphs: [
          "Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Angaben aus Formularen nutzen wir ausschließlich, um Ihre Anfrage zu bearbeiten. Analyse- oder Tracking-Werkzeuge setzen wir nicht ein.",
        ],
      },
      {
        title: "Welche Rechte haben Sie bezüglich Ihrer Daten?",
        paragraphs: [
          "Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.",
          "Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Details hierzu finden Sie unter „Recht auf Einschränkung der Verarbeitung“.",
        ],
      },
    ],
  },
  {
    title: "2. Allgemeine Hinweise und Pflichtinformationen",
    sections: [
      {
        title: "Datenschutz",
        paragraphs: [
          "Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
          "Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.",
        ],
      },
      {
        title: "Hinweis zur verantwortlichen Stelle",
        paragraphs: [
          "Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:",
          `Serdar Külcür · HAYY Psychologische Beratung · Robert-Bosch-Straße 5B · 63303 Dreieich · Telefon ${BRAND.phone} · E-Mail ${BRAND.email}`,
          "Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.",
        ],
      },
      {
        title: "Widerruf Ihrer Einwilligung zur Datenverarbeitung",
        paragraphs: [
          "Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Dazu reicht eine formlose Mitteilung per E-Mail an uns. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.",
        ],
      },
      {
        title: "Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)",
        paragraphs: [
          "Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt, haben Sie jederzeit das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch einzulegen; dies gilt auch für ein auf diese Bestimmungen gestütztes Profiling. Wenn Sie Widerspruch einlegen, werden wir Ihre betroffenen personenbezogenen Daten nicht mehr verarbeiten, es sei denn, wir können zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen (Widerspruch nach Art. 21 Abs. 1 DSGVO).",
          "Werden Ihre personenbezogenen Daten verarbeitet, um Direktwerbung zu betreiben, so haben Sie das Recht, jederzeit Widerspruch gegen die Verarbeitung zum Zwecke derartiger Werbung einzulegen; dies gilt auch für das Profiling, soweit es mit solcher Direktwerbung in Verbindung steht. Wenn Sie widersprechen, werden Ihre personenbezogenen Daten anschließend nicht mehr zum Zwecke der Direktwerbung verwendet (Widerspruch nach Art. 21 Abs. 2 DSGVO).",
        ],
      },
      {
        title: "Beschwerderecht bei der zuständigen Aufsichtsbehörde",
        paragraphs: [
          "Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde zu, insbesondere in dem Mitgliedstaat ihres gewöhnlichen Aufenthalts, ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes. Das Beschwerderecht besteht unbeschadet anderweitiger verwaltungsrechtlicher oder gerichtlicher Rechtsbehelfe.",
        ],
      },
      {
        title: "Recht auf Datenübertragbarkeit",
        paragraphs: [
          "Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen. Sofern Sie die direkte Übertragung der Daten an einen anderen Verantwortlichen verlangen, erfolgt dies nur, soweit es technisch machbar ist.",
        ],
      },
      {
        title: "Auskunft, Löschung und Berichtigung",
        paragraphs: [
          "Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und gegebenenfalls ein Recht auf Berichtigung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit an uns wenden.",
        ],
      },
      {
        title: "Recht auf Einschränkung der Verarbeitung",
        paragraphs: [
          "Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Hierzu können Sie sich jederzeit an uns wenden. Das Recht auf Einschränkung der Verarbeitung besteht in folgenden Fällen:",
        ],
        list: [
          "Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten personenbezogenen Daten bestreiten, benötigen wir in der Regel Zeit, um dies zu überprüfen. Für die Dauer der Prüfung haben Sie das Recht, die Einschränkung der Verarbeitung zu verlangen.",
          "Wenn die Verarbeitung Ihrer personenbezogenen Daten unrechtmäßig geschah oder geschieht, können Sie statt der Löschung die Einschränkung der Datenverarbeitung verlangen.",
          "Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen, Sie sie jedoch zur Ausübung, Verteidigung oder Geltendmachung von Rechtsansprüchen benötigen, haben Sie das Recht, statt der Löschung die Einschränkung der Verarbeitung zu verlangen.",
          "Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO eingelegt haben, muss eine Abwägung zwischen Ihren und unseren Interessen vorgenommen werden. Solange noch nicht feststeht, wessen Interessen überwiegen, haben Sie das Recht, die Einschränkung der Verarbeitung zu verlangen.",
        ],
        after: [
          "Wenn Sie die Verarbeitung Ihrer personenbezogenen Daten eingeschränkt haben, dürfen diese Daten – von ihrer Speicherung abgesehen – nur mit Ihrer Einwilligung oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen oder zum Schutz der Rechte einer anderen natürlichen oder juristischen Person oder aus Gründen eines wichtigen öffentlichen Interesses der Europäischen Union oder eines Mitgliedstaats verarbeitet werden.",
        ],
      },
      {
        title: "Besondere Kategorien personenbezogener Daten",
        paragraphs: [
          "Im Rahmen der Beratung können Gesundheitsdaten im Sinne von Art. 9 DSGVO anfallen. Diese verarbeiten wir ausschließlich auf Grundlage Ihrer ausdrücklichen Einwilligung; zudem unterliegen alle Inhalte der Beratung der Vertraulichkeit. Bitte teilen Sie uns über die Formulare dieser Website keine ausführlichen Gesundheitsinformationen mit, sondern besprechen Sie diese im persönlichen Gespräch.",
        ],
      },
    ],
  },
  {
    title: "3. Datenerfassung auf dieser Website",
    sections: [
      {
        title: "Cookies und lokale Speicherung",
        paragraphs: [
          "Diese Website setzt keine Cookies zu Analyse- oder Werbezwecken ein. Ihre Entscheidung im Hinweis zu externen Inhalten (z. B. Google Maps) speichern wir lokal in Ihrem Browser (localStorage), damit wir Sie nicht bei jedem Besuch erneut fragen müssen. Diese Information wird nicht an uns übertragen. Sie können sie jederzeit löschen, indem Sie die Website-Daten in Ihrem Browser entfernen.",
          "Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG, da diese Speicherung für die von Ihnen gewünschte Funktion unbedingt erforderlich ist.",
        ],
      },
      {
        title: "Anfrage-, Termin- und Kontaktformulare",
        paragraphs: [
          "Wenn Sie uns über ein Formular dieser Website eine Anfrage senden oder einen Termin anfragen, speichern wir Ihre Angaben (Name, E-Mail-Adresse, Telefonnummer, gewünschter Termin bzw. Ort, Ihre Nachricht und die gewählte Sprache) zur Bearbeitung der Anfrage und für den Fall von Anschlussfragen. Zum Schutz vor Missbrauch speichern wir außerdem einen nicht umkehrbaren Hashwert Ihrer IP-Adresse, nicht die IP-Adresse selbst.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Anbahnung oder Durchführung einer Beratung zusammenhängt, im Übrigen Art. 6 Abs. 1 lit. f DSGVO (unser berechtigtes Interesse an der Bearbeitung von Anfragen). Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Sie werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
          "Die Formulardaten werden in einer Datenbank des Dienstes Supabase (Supabase, Inc.) gespeichert, der für uns als Auftragsverarbeiter tätig ist.",
        ],
      },
      {
        title: "Kontakt per E-Mail, Telefon oder WhatsApp",
        paragraphs: [
          "Wenn Sie uns per E-Mail, Telefon oder WhatsApp kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung Ihres Anliegens. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw. f DSGVO.",
          "Für die Kontaktaufnahme über WhatsApp gelten zusätzlich die Datenschutzbestimmungen von WhatsApp Ireland Limited. Wenn Sie diese Übermittlung vermeiden möchten, nutzen Sie bitte E-Mail oder Telefon.",
        ],
      },
      {
        title: "Server-Log-Dateien",
        paragraphs: [
          "Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt. Dies sind:",
        ],
        list: [
          "Browsertyp und Browserversion",
          "verwendetes Betriebssystem",
          "Referrer-URL",
          "Hostname des zugreifenden Rechners",
          "Uhrzeit der Serveranfrage",
          "IP-Adresse",
        ],
        after: [
          "Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Die Erfassung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse an der technisch fehlerfreien Darstellung und der Optimierung der Website – hierzu müssen die Server-Log-Dateien erfasst werden.",
        ],
      },
    ],
  },
  {
    title: "4. Plugins und Tools",
    sections: [
      {
        title: "Schriftarten",
        paragraphs: [
          "Die auf dieser Website verwendeten Schriftarten werden direkt von unserem Server ausgeliefert. Beim Aufruf der Seiten wird keine Verbindung zu Servern von Google oder anderen Schriftanbietern hergestellt.",
        ],
      },
      {
        title: "Google Maps",
        paragraphs: [
          "Auf einigen Seiten können Sie eine Karte von Google Maps (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) anzeigen lassen. Die Karte wird erst geladen, nachdem Sie dem ausdrücklich zugestimmt haben. Erst dann wird Ihre IP-Adresse an Google übertragen; dabei kann es auch zu einer Übermittlung in die USA kommen.",
          "Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Sie können die Einwilligung jederzeit widerrufen, indem Sie die Website-Daten in Ihrem Browser löschen. Weitere Informationen finden Sie in der Datenschutzerklärung von Google: https://policies.google.com/privacy",
        ],
      },
    ],
  },
];

export default function DatenschutzPage() {
  return (
    <>
      <PageHeader title="Datenschutzerklärung" />

      <section className="px-5 py-14 lg:px-8 lg:py-20">
        <div className="mx-auto flex max-w-3xl flex-col gap-14">
          {CHAPTERS.map((c) => (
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
          <p className="text-[13.5px] text-muted">Stand: Dezember 2026</p>
        </div>
      </section>
    </>
  );
}
