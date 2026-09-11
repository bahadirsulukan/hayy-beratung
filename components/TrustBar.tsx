import { Certificate, Buildings, MapPin, Translate } from "@phosphor-icons/react/dist/ssr";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import Reveal from "./Reveal";

// Reihenfolge passt zu dict.trust
const ICONS = [Certificate, Buildings, MapPin, Translate];

export default function TrustBar({ lang }: { lang: Locale }) {
  const items = getDictionary(lang).trust;

  return (
    <section className="border-y border-ink/8 bg-warm-sand/50">
      <Reveal className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 py-6 lg:px-8">
        {items.map((label, i) => {
          const Icon = ICONS[i];
          return (
            <span key={label} className="flex items-center gap-2.5 text-[14px] text-ink/70">
              <Icon size={20} weight="light" className="text-hayy-blue" />
              {label}
            </span>
          );
        })}
      </Reveal>
    </section>
  );
}
