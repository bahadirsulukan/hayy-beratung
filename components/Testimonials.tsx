import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function Testimonials({ lang }: { lang: Locale }) {
  const d = getDictionary(lang).testimonials;
  const items = d.items;

  return (
    <section className="border-y border-ink/8 bg-warm-sand/40 px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-[560px] text-center">
          <h2 className="display text-3xl text-ink md:text-4xl lg:text-5xl">{d.heading}</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-muted">{d.intro}</p>
        </Reveal>

        <div className="mt-14 flex max-h-[680px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
          <TestimonialsColumn testimonials={items.slice(0, 3)} duration={19} />
          <TestimonialsColumn testimonials={items.slice(3, 6)} className="hidden md:block" duration={24} />
          <TestimonialsColumn testimonials={items.slice(6, 9)} className="hidden lg:block" duration={21} />
        </div>
      </div>
    </section>
  );
}
