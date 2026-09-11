import {
  Phone,
  EnvelopeSimple,
  InstagramLogo,
  WhatsappLogo,
  NavigationArrow,
} from "@phosphor-icons/react/dist/ssr";
import { BRAND, LOCATIONS, OPENING_TIME, ROUTES } from "@/lib/content";
import { fill } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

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
    { icon: Phone, label: BRAND.phone, href: BRAND.phoneHref, note: p.phone, external: false },
    { icon: WhatsappLogo, label: d.common.whatsapp, href: BRAND.whatsapp, note: p.whatsappNote, external: true },
    { icon: EnvelopeSimple, label: BRAND.email, href: `mailto:${BRAND.email}`, note: p.email, external: false },
    { icon: InstagramLogo, label: BRAND.instagramHandle, href: BRAND.instagram, note: p.instagram, external: true },
  ];

  return (
    <>
      <PageHeader title={p.title} intro={p.intro} />

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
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

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {LOCATIONS.map((loc, i) => (
              <Reveal as="article" key={loc.city} delay={i * 80} className="overflow-hidden rounded-3xl border border-ink/10 bg-white">
                <div className="h-64 w-full">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(`${loc.street}, ${loc.zip}`)}&output=embed&hl=${lang}`}
                    title={fill(p.mapTitle, { city: loc.city })}
                    loading="lazy"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="p-7 lg:p-8">
                  <h2 className="display text-2xl text-ink">{loc.city}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {loc.street}
                    <br />
                    {loc.zip}
                  </p>
                  <a
                    href={loc.mapsUrl}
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
