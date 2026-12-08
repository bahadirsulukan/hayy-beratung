import { PROCESS_STEPS, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionLink from "./SectionLink";

/**
 * Zweig zwischen zwei Schritten, greift das Baum-Logo auf.
 * Sitzt in jedem Schritt außer dem letzten und reicht von der Mitte des
 * eigenen Kreises bis zur Mitte des nächsten. So liegt die Linie immer
 * genau auf den Kreismitten, egal wie breit die Spalten werden.
 * Kreis 52px (Mitte bei 26px), Spaltenabstand gap-8 = 32px.
 */
function Connector({ index }: { index: number }) {
  const up = index % 2 === 0;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-[16px] left-[26px] -z-10 hidden h-5 w-[calc(100%+32px)] lg:block"
    >
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="h-full w-full">
        <path
          d={up ? "M0 10 C 60 1, 140 1, 200 10" : "M0 10 C 60 19, 140 19, 200 10"}
          fill="none"
          stroke="var(--color-hayy-blue-soft)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Blatt separat, damit es durch das Strecken der Linie nicht verzerrt. */}
      <svg
        viewBox="0 0 24 12"
        className="absolute left-1/2 h-3 w-6 -translate-x-1/2"
        style={{ top: up ? "-3px" : "11px" }}
      >
        <ellipse
          cx="12"
          cy="6"
          rx="9"
          ry="4"
          transform={`rotate(${up ? -18 : 18} 12 6)`}
          fill="var(--color-sage)"
          fillOpacity="0.6"
        />
      </svg>
    </div>
  );
}

export default function Process({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).process;

  return (
    <section id="surec" className="bg-sky-mist/40 px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="display max-w-[18ch] text-3xl text-ink md:text-4xl lg:text-5xl">{d.heading}</h2>
        </Reveal>

        <div className="relative isolate mt-14">
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal as="li" key={step} delay={i * 90} className="relative">
                {i < PROCESS_STEPS.length - 1 && <Connector index={i} />}
                <span className="relative flex h-13 w-13 items-center justify-center rounded-full bg-hayy-blue text-[15px] font-semibold text-cream">
                  {step}
                </span>
                <h3 className="display mt-5 text-[22px] text-ink">{d.steps[i].title}</h3>
                <p className="mt-2.5 max-w-[38ch] text-[15px] leading-relaxed text-muted">{d.steps[i].text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-12">
          <SectionLink href={localizedHref(lang, ROUTES.process)}>{d.link}</SectionLink>
        </Reveal>
      </div>
    </section>
  );
}
