import Link from "next/link";
import { ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";

/** Seminare und Fortbildungen für Schulen, Vereine, Moscheegemeinden und Unternehmen. */
export default function SeminarBand({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).seminars;

  return (
    <section className="px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="rounded-3xl border border-ink/10 bg-sky-mist/40 p-8 lg:p-12">
          {/* Text über die volle Breite, Button darunter rechts: der Button-Text ist lang. */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="display max-w-[26ch] text-3xl text-ink md:text-4xl">
                {d.heading}
              </h2>
              <p className="mt-5 max-w-[78ch] text-[16px] leading-relaxed text-muted">{d.text}</p>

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
              className="self-stretch rounded-full bg-hayy-blue px-8 py-4 text-center text-[15px] font-semibold text-cream sm:self-end transition-colors hover:bg-hayy-blue-deep active:translate-y-px"
            >
              {d.cta}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
