import Reveal from "./Reveal";

/**
 * Einheitlicher, flacher Kopf für alle Unterseiten.
 * Bewusst niedrig gehalten: Wer eine Unterseite öffnet, soll den Inhalt
 * sofort sehen und nicht erst an einem großen Titelblock vorbeiscrollen.
 * Auf breiten Bildschirmen steht die Einleitung rechts neben dem Titel.
 */
export default function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="border-b border-ink/8 bg-warm-sand/40 px-5 py-7 lg:px-8 lg:py-9">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <h1 className="display border-l-[3px] border-hayy-blue pl-4 text-[28px] leading-tight text-ink md:text-[34px] lg:shrink-0 lg:text-[38px]">
          {title}
        </h1>
        {intro && (
          <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted lg:text-right lg:text-[15.5px]">
            {intro}
          </p>
        )}
      </Reveal>
    </section>
  );
}
