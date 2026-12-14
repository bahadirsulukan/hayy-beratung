import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  EnvelopeSimple,
  MapPin,
  Monitor,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { BRAND, LOCATIONS, PRICING, ROUTES, SERVICES } from "@/lib/content";
import { localizedHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import BookingSection from "./BookingSection";
import BookingSummary from "./BookingSummary";
import { BookingSelectionProvider } from "./BookingSelection";
import MockScheduler from "./MockScheduler";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).pages.booking;
  return pageMetadata(lang, ROUTES.booking, p.metaTitle, p.metaDescription);
}

export default async function BookingPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const p = d.pages.booking;
  const bookingReady = isSupabaseConfigured();

  return (
    <>
      <PageHeader title={p.title} intro={p.intro} />

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        {/* Formular und Infokarte teilen sich die Auswahl. */}
        <BookingSelectionProvider>
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
            <Reveal>
              {bookingReady ? (
                <BookingSection
                  lang={lang}
                  t={d.booking}
                  forms={d.forms}
                  dayNotes={d.pages.contact.dayNote}
                  services={SERVICES.map((s) => ({
                    id: s.id,
                    title: d.services.items[s.id].title,
                  }))}
                  privacyHref={localizedHref(lang, ROUTES.privacy)}
                />
              ) : (
                <MockScheduler lang={lang} t={d.scheduler} />
              )}

              <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14.5px] text-muted">
                {p.direct}
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-hayy-blue hover:text-hayy-blue-deep"
                >
                  <Phone size={16} aria-hidden />
                  {BRAND.phone}
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-hayy-blue hover:text-hayy-blue-deep"
                >
                  <EnvelopeSimple size={16} aria-hidden />
                  {p.emailShort}
                </a>
              </p>
            </Reveal>

            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white">
                <div className="relative h-40 w-full">
                  <Image
                    src="/images/site/kapi.jpg"
                    alt={p.doorAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover"
                  />
                </div>

                {bookingReady ? (
                  <BookingSummary
                    lang={lang}
                    t={d.booking}
                    dayNotes={d.pages.contact.dayNote}
                    terms={p.terms}
                    termsHref={localizedHref(lang, ROUTES.pricing)}
                    privacy={p.privacy}
                    services={SERVICES.map((s) => ({ id: s.id, title: d.services.items[s.id].title }))}
                  />
                ) : (
                  <div className="p-7">
                    <h2 className="text-[13px] font-semibold tracking-wide text-ink">
                      {p.place}
                    </h2>
                    <div className="mt-4 flex flex-col gap-3">
                      <p className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink/75">
                        <Monitor
                          size={18}
                          className="mt-0.5 shrink-0 text-hayy-blue"
                          aria-hidden
                        />
                        {p.online}
                      </p>
                      {LOCATIONS.map((loc) => (
                        <p
                          key={loc.key}
                          className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink/75"
                        >
                          <MapPin
                            size={18}
                            className="mt-0.5 shrink-0 text-hayy-blue"
                            aria-hidden
                          />
                          <span>
                            {loc.city}, {loc.street}
                            <span className="mt-0.5 block text-[13px] text-ink/50">
                              {d.pages.contact.dayNote[loc.key]}
                            </span>
                          </span>
                        </p>
                      ))}
                    </div>

                    <dl className="mt-7 border-t border-ink/10 pt-6">
                      {PRICING.map((plan) => {
                        const t = d.pricing.plans[plan.id];
                        return (
                          <div
                            key={plan.id}
                            className="flex items-baseline justify-between gap-4 py-1.5"
                          >
                            <dt className="text-[14.5px] text-muted">
                              {t.title}
                              <span className="text-ink/45">
                                {" "}
                                · {t.duration}
                              </span>
                            </dt>
                            <dd className="text-[15px] font-semibold text-ink">
                              {plan.price}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                    <Link
                      href={localizedHref(lang, ROUTES.pricing)}
                      className="mt-4 inline-block text-[14.5px] font-semibold text-hayy-blue transition-colors hover:text-hayy-blue-deep"
                    >
                      {p.terms}
                    </Link>

                    <p className="mt-7 flex items-start gap-2.5 border-t border-ink/10 pt-6 text-[13.5px] leading-relaxed text-muted">
                      <ShieldCheck
                        size={17}
                        className="mt-0.5 shrink-0 text-sage"
                        aria-hidden
                      />
                      {p.privacy}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </BookingSelectionProvider>
      </section>
    </>
  );
}
