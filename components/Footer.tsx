import Image from "next/image";
import Link from "next/link";
import { Phone, EnvelopeSimple, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import { BRAND, LOCATIONS, NAV_KEYS, OPENING_TIME, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Locale }) {
  const d = getDictionary(lang);
  const f = d.footer;

  return (
    <footer className="mt-auto border-t border-ink/10 bg-white">
      {/* Notfall-Hinweis. Bewusst zuoberst und nicht versteckt. */}
      <div className="border-b border-ink/8 bg-sky-mist/50">
        <p className="mx-auto max-w-7xl px-5 py-4 text-center text-[14px] leading-relaxed text-ink/75 lg:px-8">
          {f.emergencyBefore} <strong className="font-semibold">112</strong>{" "}
          {f.emergencyAfter}{" "}
          <a
            href="tel:08001110111"
            className="font-semibold text-hayy-blue underline underline-offset-2"
          >
            0800 111 0 111
          </a>
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-4 lg:px-8">
        <div>
          <Image src="/logo.png" alt="HAYY Beratung" width={1006} height={494} className="h-14 w-auto" />
          <p className="mt-5 max-w-[34ch] text-[14.5px] leading-relaxed text-muted">{f.tagline}</p>
        </div>

        <div>
          <h2 className="text-[13px] font-semibold tracking-wide text-ink">{f.pages}</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <Link
                  href={localizedHref(lang, ROUTES[key])}
                  className="text-[14.5px] text-muted transition-colors hover:text-hayy-blue"
                >
                  {d.nav[key]}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={localizedHref(lang, ROUTES.booking)}
                className="text-[14.5px] text-muted transition-colors hover:text-hayy-blue"
              >
                {d.common.booking}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-[13px] font-semibold tracking-wide text-ink">{f.addresses}</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {LOCATIONS.map((loc) => (
              <li key={loc.city}>
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14.5px] leading-relaxed text-muted transition-colors hover:text-hayy-blue"
                >
                  <span className="block font-medium text-ink/85">{loc.city}</span>
                  {loc.street}
                  <br />
                  {loc.zip}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[13px] font-semibold tracking-wide text-ink">{f.contact}</h2>
          <ul className="mt-4 flex flex-col gap-3">
            <li>
              <a href={BRAND.phoneHref} className="flex items-center gap-2.5 text-[14.5px] text-muted transition-colors hover:text-hayy-blue">
                <Phone size={17} aria-hidden />
                {BRAND.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2.5 text-[14.5px] text-muted transition-colors hover:text-hayy-blue">
                <EnvelopeSimple size={17} aria-hidden />
                {BRAND.email}
              </a>
            </li>
            <li>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[14.5px] text-muted transition-colors hover:text-hayy-blue"
              >
                <InstagramLogo size={17} aria-hidden />
                {BRAND.instagramHandle}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-[14.5px] leading-relaxed text-muted">
            {f.days}
            <br />
            {OPENING_TIME}
          </p>
        </div>
      </div>

      <div className="border-t border-ink/8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-[13.5px] text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} {BRAND.legalName}
          </p>
          <nav className="flex gap-6" aria-label={d.common.legal}>
            <Link href={localizedHref(lang, ROUTES.impressum)} className="transition-colors hover:text-hayy-blue">
              {d.common.impressum}
            </Link>
            <Link href={localizedHref(lang, ROUTES.privacy)} className="transition-colors hover:text-hayy-blue">
              {d.common.privacy}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
