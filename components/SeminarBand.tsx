import Link from "next/link";
import { ChalkboardTeacher } from "@phosphor-icons/react/dist/ssr";
import { ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";

/** Seminaranfragen für Schulen, Vereine, Gemeinden und Unternehmen. */
export default function SeminarBand({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).seminars;

  return (
    <section className="px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="rounded-3xl border border-ink/10 bg-sky-mist/40 p-8 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.24em] text-hayy-blue uppercase">
                <ChalkboardTeacher size={18} weight="light" aria-hidden />
                {d.eyebrow}
              </p>
              <h2 className="display mt-4 max-w-[26ch] text-3xl text-ink md:text-4xl">
                {d.heading}
              </h2>
              <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-muted">{d.text}</p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {d.topics.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-hayy-blue/20 bg-white px-3.5 py-1.5 text-[13.5px] text-hayy-blue-deep"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={localizedHref(lang, ROUTES.seminars)}
              className="shrink-0 rounded-full bg-hayy-blue px-8 py-4 text-center text-[15px] font-semibold text-cream lg:whitespace-nowrap transition-colors hover:bg-hayy-blue-deep active:translate-y-px"
            >
              {d.cta}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
