import Image from "next/image";
import Link from "next/link";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { BRAND, ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";

/** Abschluss-Band für Unterseiten, gleiche Bildsprache wie der Home-CTA. */
export default function CtaBand({
  lang,
  title,
  text,
}: {
  lang: Locale;
  title?: string;
  text?: string;
}) {
  const d = getDictionary(lang);

  return (
    <section className="relative isolate overflow-hidden">
      <Image src="/images/site/kapi.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      {/* Heller Schleier, damit der Text auf dem Foto lesbar bleibt */}
      <div className="absolute inset-0 -z-10 bg-cream/88" aria-hidden />

      <Reveal className="mx-auto max-w-3xl px-5 py-24 text-center lg:px-8 lg:py-28">
        <h2 className="display text-3xl text-ink md:text-4xl lg:text-5xl">{title ?? d.cta.title}</h2>
        <p className="mx-auto mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink/75">{text ?? d.cta.text}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={localizedHref(lang, ROUTES.booking)}
            className="rounded-full bg-hayy-blue px-8 py-4 text-[15px] font-semibold whitespace-nowrap text-cream transition-colors hover:bg-hayy-blue-deep active:translate-y-px"
          >
            {d.common.booking}
          </Link>
          <a
            href={BRAND.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full border border-ink/25 bg-cream/70 px-8 py-4 text-[15px] font-semibold whitespace-nowrap text-ink/80 transition-colors hover:border-ink/45 hover:text-ink active:translate-y-px"
          >
            <WhatsappLogo size={20} weight="fill" aria-hidden />
            {d.common.whatsapp}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
