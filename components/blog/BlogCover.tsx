import Image from "next/image";
import { Leaf, UsersThree, Plant, Fingerprint, SunHorizon } from "@phosphor-icons/react/dist/ssr";
import type { BlogTopic } from "@/lib/blog";

// Ersatz-Titelbild, solange für einen Artikel noch kein Foto existiert:
// ruhige Fläche in Themenfarbe mit einem großen, feinen Symbol.
const FALLBACK: Record<BlogTopic, { Icon: typeof Leaf; className: string }> = {
  ruh: { Icon: Leaf, className: "bg-sky-mist text-hayy-blue/45" },
  iliski: { Icon: UsersThree, className: "bg-warm-sand text-[#b08a5c]/55" },
  ergen: { Icon: Plant, className: "bg-[#e6ebe1] text-sage" },
  kisilik: { Icon: Fingerprint, className: "bg-[#ece7f0] text-[#8f7fa6]/60" },
  anlam: { Icon: SunHorizon, className: "bg-[#f4ead9] text-[#c79a52]/60" },
};

export default function BlogCover({
  image,
  topic,
  sizes,
  priority,
}: {
  image: string | null;
  topic: BlogTopic;
  sizes: string;
  priority?: boolean;
}) {
  if (image) {
    return (
      <Image
        src={image}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    );
  }
  const { Icon, className } = FALLBACK[topic];
  return (
    <div className={`absolute inset-0 flex items-center justify-center ${className}`} aria-hidden>
      <div className="absolute -right-10 -bottom-16 size-56 rounded-full bg-white/35" />
      <div className="absolute -top-12 -left-8 size-40 rounded-full bg-white/25" />
      <Icon weight="thin" className="relative size-[38%] transition-transform duration-700 ease-out group-hover:scale-105" />
    </div>
  );
}
