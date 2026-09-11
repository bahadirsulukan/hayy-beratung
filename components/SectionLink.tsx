import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

/** Verweis von einer Home-Sektion auf die zugehörige Unterseite. */
export default function SectionLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-[15px] font-semibold text-hayy-blue transition-colors hover:text-hayy-blue-deep"
    >
      {children}
      <ArrowRight
        size={17}
        weight="bold"
        aria-hidden
        className="transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}
