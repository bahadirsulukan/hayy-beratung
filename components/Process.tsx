import { PROCESS_STEPS, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionLink from "./SectionLink";

/** Zweig-Linie zwischen den Schritten, greift das Baum-Logo auf. */
function BranchLine() {
  return (
    <svg
      viewBox="0 0 1000 40"
      preserveAspectRatio="none"
      aria-hidden
      className="absolute top-[26px] right-0 left-0 hidden h-10 w-full lg:block"
    >
      <path
        d="M0 20 C 120 6, 210 34, 330 20 S 540 6, 660 20 S 880 34, 1000 20"
        fill="none"
        stroke="var(--color-hayy-blue-soft)"
        strokeWidth="1.5"
      />
      {[165, 415, 665, 855].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 === 0 ? 14 : 22})`}>
          <ellipse
            rx="9"
            ry="4"
            transform={`rotate(${i % 2 === 0 ? -22 : 22})`}
            fill="var(--color-sage)"
            fillOpacity="0.55"
          />
        </g>
      ))}
    </svg>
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

        <div className="relative mt-14">
          <BranchLine />

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal as="li" key={step} delay={i * 90} className="relative">
                <span className="flex h-13 w-13 items-center justify-center rounded-full bg-hayy-blue text-[15px] font-semibold text-cream">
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
