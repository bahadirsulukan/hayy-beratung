import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import HeroMedia from "./HeroMedia";

const POSTER = "/images/site/hero.jpg";

// Sobald public/videos/hero.mp4 existiert, wird das Video statt des Fotos
// ausgespielt. Bis dahin wird gar kein Video-Request abgesetzt.
const hasVideo = fs.existsSync(path.join(process.cwd(), "public", "videos", "hero.mp4"));

export default function Hero({ lang }: { lang: Locale }) {
  const d = getDictionary(lang);
  const h = d.hero;

  return (
    <section id="top" className="relative overflow-hidden lg:min-h-[620px] xl:min-h-[660px]">
      {/* Text. Auf lg bewusst schmaler als die Hälfte, damit rechts Luft für
          den Bogen bleibt. */}
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative z-10 py-14 lg:w-[53%] lg:py-28 xl:py-32">
          <h1 className="display hero-in text-5xl text-ink md:text-6xl lg:text-[52px] xl:text-[68px]">
            {h.title}
          </h1>

          <p
            className="hero-in mt-6 text-[19px] font-semibold text-hayy-blue lg:text-xl"
            style={{ animationDelay: "80ms" }}
          >
            {h.name}
          </p>

          {/* Zwei kurze Zeilen statt eines Absatzes: Praxis und Online getrennt. */}
          <div
            className="hero-in mt-4 flex max-w-[46ch] flex-col gap-1.5 text-[17px] leading-relaxed text-muted lg:text-lg"
            style={{ animationDelay: "120ms" }}
          >
            {h.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div
            className="hero-in mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "240ms" }}
          >
            <Link
              href={localizedHref(lang, ROUTES.booking)}
              className="rounded-full bg-hayy-blue px-8 py-4 text-center text-[15px] font-semibold whitespace-nowrap text-cream transition-colors hover:bg-hayy-blue-deep active:translate-y-px"
            >
              {d.common.booking}
            </Link>
            <Link
              href={localizedHref(lang, ROUTES.services)}
              className="rounded-full border border-ink/20 px-8 py-4 text-center text-[15px] font-semibold whitespace-nowrap text-ink/80 transition-colors hover:border-ink/40 hover:text-ink active:translate-y-px"
            >
              {h.secondary}
            </Link>
          </div>
        </div>
      </div>

      {/* Medium. Mobil unter dem Text als Bogen, ab lg rechts angeschnitten. */}
      <div className="hero-image-in px-5 pb-14 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[45%] lg:px-0 lg:pb-0 xl:w-[47%]">
        <div className="relative h-[340px] overflow-hidden rounded-t-[140px] sm:h-[440px] lg:h-full lg:rounded-t-none lg:rounded-tl-[260px] lg:rounded-bl-[80px] xl:rounded-tl-[300px]">
          {hasVideo ? (
            <HeroMedia poster={POSTER} alt={h.alt} />
          ) : (
            <Image
              src={POSTER}
              alt={h.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 47vw"
              className="object-cover object-[62%_center]"
            />
          )}
        </div>
      </div>
    </section>
  );
}
