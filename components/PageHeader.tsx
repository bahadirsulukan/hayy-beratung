import Reveal from "./Reveal";

/** Einheitlicher Kopf für alle Unterseiten. */
export default function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro: string;
}) {
  return (
    <section className="border-b border-ink/8 bg-warm-sand/40 px-5 py-16 lg:px-8 lg:py-24">
      <Reveal className="mx-auto max-w-7xl">
        <h1 className="display max-w-[18ch] text-4xl text-ink md:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-muted lg:text-lg">
          {intro}
        </p>
      </Reveal>
    </section>
  );
}
