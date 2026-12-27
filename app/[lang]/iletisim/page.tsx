import Link from "next/link";
import {
  Phone,
  EnvelopeSimple,
  InstagramLogo,
  WhatsappLogo,
  NavigationArrow,
  Info,
} from "@phosphor-icons/react/dist/ssr";
import { BRAND, LOCATIONS, OPENING_TIME, ROUTES, mapDirectionsUrl } from "@/lib/content";
import { fill, localizedHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import MapEmbed from "@/components/MapEmbed";
import RequestForm from "@/components/RequestForm";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).pages.contact;
  return pageMetadata(lang, ROUTES.contact, p.metaTitle, p.metaDescription);
}

export default async function ContactPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const p = d.pages.contact;

  const channels = [
    { icon: WhatsappLogo, label: d.common.whatsapp, href: BRAND.whatsapp, note: p.whatsappNote, external: true },
    { icon: Phone, label: BRAND.phone, href: BRAND.phoneHref, note: p.phone, external: false },
    { icon: EnvelopeSimple, label: BRAND.email, href: `mailto:${BRAND.email}`, note: p.email, external: false },
    { icon: InstagramLogo, label: BRAND.instagramHandle, href: BRAND.instagram, note: p.instagram, external: true },
  ];

  return (
    <>
      <PageHeader title={p.title} intro={p.intro} />

      <section className="px-5 pt-10 pb-16 lg:px-8 lg:pt-12 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Direkte Wege zuerst. Wer schreiben will, soll nicht scrollen. */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ icon: Icon, label, href, note, external }, i) => (
              <Reveal key={href} delay={i * 60}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-6 transition-colors hover:border-hayy-blue/40"
                >
                  <Icon size={24} weight="light" className="text-hayy-blue" aria-hidden />
                  <span className="mt-4 text-[13px] tracking-wide text-muted">{note}</span>
                  <span className="mt-1 text-[15.5px] font-medium text-ink">{label}</span>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Formular direkt unter den Kontaktwegen: niemand soll erst
              an den Karten vorbeiscrollen, um schreiben zu können. */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-start">
            <Reveal>
              <RequestForm
                kind="contact"
                lang={lang}
                t={d.forms}
                privacyHref={localizedHref(lang, ROUTES.privacy)}
                labels={{
                  heading: d.forms.contact.heading,
                  intro: d.forms.contact.intro,
                  messageLabel: d.forms.contact.message,
                  messagePlaceholder: d.forms.contact.messagePlaceholder,
                  messageHint: d.forms.contact.messageHint,
                  submit: d.forms.contact.submit,
                  successTitle: d.forms.contact.successTitle,
                  successText: d.forms.contact.successText,
                }}
              />
            </Reveal>

            <Reveal delay={70} className="rounded-3xl bg-hayy-blue px-7 py-7 text-cream">
              <h2 className="display text-2xl">{d.cta.title}</h2>
              <p className="mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-cream/90">
                {d.cta.text}
              </p>
              <Link
                href={localizedHref(lang, ROUTES.booking)}
                className="mt-6 inline-block rounded-full bg-cream px-7 py-3.5 text-center text-[14.5px] font-semibold whitespace-nowrap text-hayy-blue-deep transition-opacity hover:opacity-90"
              >
                {d.common.booking}
              </Link>

              <dl className="mt-7 flex flex-col gap-3 border-t border-cream/25 pt-6 text-[14px]">
                {LOCATIONS.map((loc) => (
                  <div key={loc.key}>
                    <dt className="font-semibold">{loc.city}</dt>
                    <dd className="text-cream">{p.dayNote[loc.key]}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {LOCATIONS.map((loc, i) => (
              <Reveal
                as="article"
                key={loc.key}
                delay={i * 80}
                className="overflow-hidden rounded-3xl border border-ink/10 bg-white"
              >
                {/* Satellitenansicht, erst nach Einwilligung geladen. */}
                <div className="h-64 w-full">
                  <MapEmbed
                    query={loc.mapsQuery}
                    title={fill(p.mapTitle, { city: loc.city })}
                    lang={lang}
                    t={d.cookies}
                  />
                </div>

                <div className="p-7 lg:p-8">
                  <h2 className="display text-2xl text-ink">{loc.city}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {loc.street}
                    <br />
                    {loc.zip}
                    <br />
                    <span className="text-ink/70">{loc.building[lang]}</span>
                  </p>

                  <p className="mt-4 flex items-start gap-2.5 rounded-2xl bg-sky-mist/50 px-4 py-3 text-[13.5px] leading-relaxed text-ink/75">
                    <Info size={16} className="mt-0.5 shrink-0 text-hayy-blue" aria-hidden />
                    {p.dayNote[loc.key]}
                  </p>

                  <a
                    href={mapDirectionsUrl(loc.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-hayy-blue transition-colors hover:text-hayy-blue-deep"
                  >
                    <NavigationArrow size={17} weight="fill" aria-hidden />
                    {p.directions}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 rounded-3xl bg-warm-sand/50 p-7 lg:p-8">
            <h2 className="text-[13px] font-semibold tracking-wide text-ink">{p.hoursHeading}</h2>
            <p className="mt-3 text-[16px] text-ink/80">
              {d.footer.days}, {OPENING_TIME}
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.hoursText}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
