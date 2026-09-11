import { FaqAccordion } from "@/components/ui/faq-chat-accordion";
import { ROUTES } from "@/lib/content";
import { localizedHref, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionLink from "./SectionLink";

export default function Faq({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).faq;

  return (
    <section id="sss" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
          <Reveal>
            <h2 className="display max-w-[14ch] text-3xl text-ink md:text-4xl lg:text-5xl">{d.heading}</h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-relaxed text-muted">{d.intro}</p>
            <div className="mt-7">
              <SectionLink href={localizedHref(lang, ROUTES.contact)}>{d.link}</SectionLink>
            </div>
          </Reveal>

          <Reveal>
            <FaqAccordion data={d.items} timestamp="" className="p-0" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
