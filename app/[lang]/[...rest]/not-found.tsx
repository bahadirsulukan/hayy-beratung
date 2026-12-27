import { getDictionary } from "@/lib/i18n";
import { LOCALES } from "@/lib/i18n/config";
import NotFoundView from "@/components/NotFoundView";

// not-found.tsx bekommt keine params. Deshalb gehen alle drei Fassungen an
// den Client, der die Sprache aus der Adresse liest.
export default function NotFound() {
  const texts = Object.fromEntries(
    LOCALES.map((l) => {
      const d = getDictionary(l);
      return [l, { ...d.notFound, booking: d.common.booking }];
    }),
  );
  return <NotFoundView texts={texts} />;
}
