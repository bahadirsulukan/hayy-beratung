import {
  Phone,
  WhatsappLogo,
  EnvelopeSimple,
  ChalkboardTeacher,
} from "@phosphor-icons/react/dist/ssr";
import { BRAND, ROUTES } from "@/lib/content";
import { localizedHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/i18n/metadata";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import RequestForm from "@/components/RequestForm";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const lang = await getLang(params);
  const p = getDictionary(lang).pages.seminars;
  return pageMetadata(lang, ROUTES.seminars, p.metaTitle, p.metaDescription);
}

export default async function SeminarsPage({ params }: Props) {
  const lang = await getLang(params);
  const d = getDictionary(lang);
  const p = d.pages.seminars;

  const channels = [
    { icon: WhatsappLogo, label: d.common.whatsapp, href: BRAND.whatsapp, external: true },
    { icon: Phone, label: BRAND.phone, href: BRAND.phoneHref, external: false },
    { icon: EnvelopeSimple, label: BRAND.email, href: `mailto:${BRAND.email}`, external: false },
  ];

  return (
    <>
      <PageHeader title={p.title} intro={p.intro} />

      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
          <div>
            <Reveal>
              <p className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.24em] text-hayy-blue uppercase">
                <ChalkboardTeacher size={18} weight="light" aria-hidden />
                {d.seminars.eyebrow}
              </p>
              <h2 className="display mt-4 max-w-[26ch] text-3xl text-ink md:text-4xl">
                {d.seminars.heading}
              </h2>
              <p className="mt-5 max-w-[64ch] text-[16.5px] leading-relaxed text-muted">
                {d.seminars.text}
              </p>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="display text-2xl text-ink">{d.seminars.topicsHeading}</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {d.seminars.topics.map((t, i) => (
                  <li
                    key={t}
                    className="rounded-2xl border border-ink/8 bg-white px-5 py-4 text-[15px] leading-snug text-ink/80"
                  >
                    <span className="mr-2.5 text-[13px] font-semibold text-hayy-blue tabular-nums">
                      {`${i + 1}`.padStart(2, "0")}
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <RequestForm
              kind="seminar"
              lang={lang}
              t={d.forms}
              privacyHref={localizedHref(lang, ROUTES.privacy)}
              labels={{
                heading: d.forms.seminar.heading,
                messageLabel: d.forms.seminar.message,
                messagePlaceholder: d.forms.seminar.messagePlaceholder,
                submit: d.forms.seminar.submit,
                successTitle: d.forms.seminar.successTitle,
                successText: d.forms.seminar.successText,
              }}
            />

            <div className="mt-5 rounded-3xl border border-ink/10 bg-warm-sand/50 p-6">
              <h3 className="text-[13px] font-semibold tracking-wide text-ink">
                {d.seminars.cta}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {channels.map(({ icon: Icon, label, href, external }) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-2.5 text-[14.5px] font-medium text-ink/80 transition-colors hover:text-hayy-blue"
                    >
                      <Icon size={18} weight="light" className="text-hayy-blue" aria-hidden />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
