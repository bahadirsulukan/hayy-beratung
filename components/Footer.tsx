import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  EnvelopeSimple,
  Clock,
  MapPin,
  NavigationArrow,
  CaretRight,
} from "@phosphor-icons/react/dist/ssr";
import {
  BRAND,
  EMERGENCY_NUMBERS,
  PAYMENT_READY,
  LOCATIONS,
  OPENING_TIME,
  ROUTES,
  SERVICES,
  STUDIO,
  mapDirectionsUrl,
} from "@/lib/content";
import { fill, localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";

/** Kleines Studio-Zeichen vor dem Namen, rein dekorativ.
 *  Das ✦ kommt aus einer Ersatzschrift und sitzt dort tiefer; -1px gleicht das aus. */
function Sparkle() {
  return (
    <span aria-hidden className="-translate-y-px text-[18px] leading-none tracking-normal text-hayy-blue">
      ✦
    </span>
  );
}

export default function Footer({ lang }: { lang: Locale }) {
  const d = getDictionary(lang);
  const f = d.footer;
  // {name} bleibt stehen und wird unten als eigenes Element mit lang="tr" eingesetzt.
  const [before, after] = fill(f.copyright, {
    year: String(new Date().getFullYear()),
    name: "{name}",
  }).split("{name}");

  return (
    <footer className="mt-auto border-t border-ink/10 bg-white">
      {/* Notfall-Hinweis. Bewusst zuoberst und nicht versteckt. */}
      <div className="border-b border-ink/8 bg-sky-mist/50">
        <div className="mx-auto max-w-7xl px-5 py-7 lg:px-8">
          <p className="text-[14px] leading-relaxed text-ink/80">
            <strong className="font-semibold text-ink">{f.emergency.title}.</strong> {f.emergency.intro}
          </p>
          <ul className="mt-4 grid gap-x-8 gap-y-3 text-[14px] leading-relaxed text-ink/75 sm:grid-cols-2 lg:grid-cols-4">
            {EMERGENCY_NUMBERS.map((numbers, i) => (
              <li key={numbers[0].href}>
                {numbers.map((n, j) => (
                  <span key={n.href}>
                    {j > 0 && ` ${f.emergency.or} `}
                    <a href={n.href} className="font-semibold whitespace-nowrap text-hayy-blue underline underline-offset-2">
                      {n.label}
                    </a>
                  </span>
                ))}
                <span className="block">{f.emergency.lines[i]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Zwei Etagen. Oben: Marke und die direkten Wege (Telefon, E-Mail,
          Instagram, Zeiten). Unten zwei gleich breite Hälften: wo wir sind
          und woran wir arbeiten. Keine Seitenliste, die steht im Header. */}
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10">
          <Link
            href={localizedHref(lang, ROUTES.home)}
            aria-label={d.common.homeLabel}
            className="inline-block self-start lg:self-auto"
          >
            <Image src="/logo.png" alt="HAYY Beratung" width={1006} height={494} className="h-20 w-auto lg:h-24" />
          </Link>

          {/* Verbandsmitgliedschaft mittig zwischen Marke und Kontakt. */}
          <div className="flex items-center gap-3.5 lg:justify-center">
            {/* alt leer: Der Text daneben nennt den Verband bereits. */}
            <Image
              src="/images/vfp-logo.png"
              alt=""
              width={128}
              height={128}
              className="h-14 w-14 shrink-0 rounded-full"
            />
            <p className="max-w-[30ch] text-[13px] leading-snug text-muted">
              <span className="block text-[14px] font-medium text-ink/85">{f.memberLabel}</span>
              {f.memberName}
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-2.5 text-[17px] font-medium text-ink transition-colors hover:text-hayy-blue"
              >
                <Phone size={19} className="shrink-0 text-hayy-blue" aria-hidden />
                {BRAND.phone}
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 text-[17px] font-medium text-ink transition-colors hover:text-hayy-blue"
              >
                <EnvelopeSimple size={19} className="shrink-0 text-hayy-blue" aria-hidden />
                {BRAND.email}
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${BRAND.instagramHandle}`}
                className="flex h-10 w-10 items-center justify-center rounded-2xl transition-transform hover:scale-105"
              >
                <InstagramBrandIcon />
              </a>
            </div>
            <p className="flex items-center gap-2 text-[14px] text-muted">
              <Clock size={16} className="shrink-0 text-hayy-blue" aria-hidden />
              {f.days}, {OPENING_TIME}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-12 border-t border-ink/8 pt-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[13px] font-semibold tracking-wide text-ink">{f.services}</h2>
            <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`${localizedHref(lang, ROUTES.services)}#${s.id}`}
                    className="group flex items-start gap-2 text-[14.5px] leading-snug text-muted transition-colors hover:text-hayy-blue"
                  >
                    <CaretRight
                      size={13}
                      weight="bold"
                      className="mt-[4px] shrink-0 text-hayy-blue/60 transition-transform group-hover:translate-x-0.5 group-hover:text-hayy-blue"
                      aria-hidden
                    />
                    {d.services.items[s.id].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[13px] font-semibold tracking-wide text-ink">{f.addresses}</h2>
            <ul className="mt-5 grid gap-8 sm:grid-cols-2">
              {LOCATIONS.map((loc) => (
                <li key={loc.key} className="text-[14.5px] leading-relaxed text-muted">
                  <p className="flex items-center gap-2 text-[15.5px] font-medium text-ink">
                    <MapPin size={17} weight="fill" className="shrink-0 text-hayy-blue" aria-hidden />
                    {loc.city}
                  </p>
                  <p className="mt-2">
                    {loc.street}
                    <br />
                    {loc.zip}
                    <br />
                    <span className="text-ink/70">{loc.building[lang]}</span>
                  </p>
                  <p className="mt-3">
                    <span className="inline-block rounded-full bg-sky-mist/70 px-3 py-1 text-[12.5px] font-medium text-hayy-blue-deep">
                      {f.dayShort[loc.key]}
                    </span>
                  </p>
                  <a
                    href={mapDirectionsUrl(loc.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-hayy-blue transition-colors hover:text-hayy-blue-deep"
                  >
                    <NavigationArrow size={15} weight="fill" aria-hidden />
                    {d.pages.contact.directions}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Abschlussleiste über die volle Breite: Copyright ganz links,
          Rechtliches ganz rechts, nur der Studio-Credit in der Mitte. */}
      <div className="border-t border-ink/8 bg-warm-sand/40">
        <div className="grid w-full gap-3 px-5 py-5 text-center text-[11.5px] tracking-[0.12em] text-muted uppercase lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8 lg:px-16 lg:text-left">
          <p>
            {before}
            {/* Firmenname ist türkisch: auch auf DE/EN mit türkischen
                Großbuchstaben (PSİKOLOJİK, nicht PSIKOLOJIK). */}
            <span lang="tr">{BRAND.legalName}</span>
            {after}
          </p>

          {/* Flex-Zeile statt Fließtext: Das größere ✦ würde sonst den
              Studionamen im Textfluss nach oben schieben. */}
          <p className="flex items-center justify-center gap-1.5">
            <span>{f.credit}</span>
            {STUDIO.url ? (
              <a
                href={STUDIO.url}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-1.5 font-semibold text-ink/80 transition-colors hover:text-hayy-blue"
              >
                <Sparkle />
                <span lang="en">{STUDIO.name}</span>
              </a>
            ) : (
              <span className="flex items-center gap-1.5 font-semibold text-ink/80">
                <Sparkle />
                {/* lang="en": sonst wird auf TR aus STUDIO ein STUDİO. */}
                <span lang="en">{STUDIO.name}</span>
              </span>
            )}
          </p>

          <nav className="flex justify-center gap-6 lg:justify-end" aria-label={d.common.legal}>
            {PAYMENT_READY && (
              <Link
                href={localizedHref(lang, ROUTES.payment)}
                className="transition-colors hover:text-hayy-blue"
              >
                {d.payment.link}
              </Link>
            )}
            <Link
              href={localizedHref(lang, ROUTES.impressum)}
              className="transition-colors hover:text-hayy-blue"
            >
              {d.common.impressum}
            </Link>
            <Link
              href={localizedHref(lang, ROUTES.privacy)}
              className="transition-colors hover:text-hayy-blue"
            >
              {d.common.privacy}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

/**
 * Instagram-Logo in den Markenfarben (Farbverlauf, weiße Kamera),
 * wie es Instagram für Verlinkungen vorgibt.
 */
function InstagramBrandIcon() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden>
      <defs>
        <radialGradient id="ig-grad" cx="0.3" cy="1.07" r="1.3">
          <stop offset="0" stopColor="#fdf497" />
          <stop offset="0.05" stopColor="#fdf497" />
          <stop offset="0.45" stopColor="#fd5949" />
          <stop offset="0.6" stopColor="#d6249f" />
          <stop offset="0.9" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="16" fill="url(#ig-grad)" />
      <rect x="11" y="11" width="26" height="26" rx="9.5" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="31.4" cy="16.6" r="1.9" fill="#fff" />
    </svg>
  );
}
