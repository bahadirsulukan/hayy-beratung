// Sprachunabhängige Daten: Kontakt, Orte, Bilder, Preise, Layout.
// Alle sichtbaren Texte liegen in lib/i18n/dictionaries/*.ts.

export const BRAND = {
  name: "HAYY Beratung",
  legalName: "HAYY Psikolojik Danışmanlık",
  phone: "0177 3675625",
  phoneHref: "tel:+491773675625",
  whatsapp: "https://wa.me/491773675625",
  email: "info@hayyberatung.de",
  instagram: "https://instagram.com/hayyberatung",
  instagramHandle: "@hayyberatung",
};

export const LOCATIONS = [
  {
    city: "Dreieich",
    street: "Robert-Bosch-Str. 5B",
    zip: "63303 Dreieich",
    mapsUrl: "https://maps.google.com/?q=Robert-Bosch-Str.+5B,+63303+Dreieich",
  },
  {
    city: "Mannheim",
    street: "Gryphiusweg 38",
    zip: "68307 Mannheim",
    mapsUrl: "https://maps.google.com/?q=Gryphiusweg+38,+68307+Mannheim",
  },
];

/** Pfade ohne Sprachpräfix. Mit localizedHref(lang, ROUTES.x) verlinken. */
export const ROUTES = {
  home: "/",
  services: "/danismanlik-alanlari",
  process: "/surec",
  about: "/hakkimizda",
  pricing: "/ucretler",
  contact: "/iletisim",
  booking: "/randevu",
  impressum: "/impressum",
  privacy: "/datenschutz",
} as const;

export const NAV_KEYS = ["services", "process", "about", "pricing", "contact"] as const;
export type NavKey = (typeof NAV_KEYS)[number];

export type ServiceId =
  | "cift-aile"
  | "cocuk-genc"
  | "business"
  | "yas"
  | "bireysel"
  | "hipnoz";

export type Service = {
  id: ServiceId;
  icon: "couple" | "child" | "briefcase" | "leaf" | "person" | "spiral";
  /** Optionales Foto, macht die Bento-Kachel visuell schwerer. */
  image?: string;
  /** Sand-Tönung statt Weiß, sorgt für Rhythmus im Raster. */
  tinted?: boolean;
  span: string;
};

export const SERVICES: Service[] = [
  { id: "cift-aile", icon: "couple", image: "/images/site/cift-aile.jpg", span: "lg:col-span-2" },
  { id: "cocuk-genc", icon: "child", image: "/images/site/cocuk.jpg", span: "lg:col-span-1" },
  { id: "business", icon: "briefcase", span: "lg:col-span-1" },
  { id: "yas", icon: "leaf", image: "/images/site/yas.jpg", tinted: true, span: "lg:col-span-2" },
  { id: "bireysel", icon: "person", image: "/images/site/bireysel.jpg", span: "lg:col-span-2" },
  { id: "hipnoz", icon: "spiral", span: "lg:col-span-1" },
];

export const SERVICE_IDS = SERVICES.map((s) => s.id) as [ServiceId, ...ServiceId[]];

export type TeamKey = "serdar" | "melek";

export const TEAM: {
  key: TeamKey;
  name: string;
  initials: string;
  photo: string;
  photoPosition: string;
}[] = [
  {
    key: "serdar",
    name: "Serdar Külçür",
    initials: "SK",
    photo: "/images/team/serdar-kulcur-portrait.jpg",
    photoPosition: "50% 30%",
  },
  {
    key: "melek",
    name: "Melek Atmaca Çakmak",
    initials: "MA",
    photo: "/images/team/melek-atmaca-cakmak-portrait.jpg",
    photoPosition: "50% 30%",
  },
];

export type PlanId = "standart" | "ilk";

export const PRICING: { id: PlanId; price: string; featured: boolean }[] = [
  { id: "standart", price: "100 €", featured: false },
  { id: "ilk", price: "200 €", featured: true },
];

export const PROCESS_STEPS = ["01", "02", "03", "04"];

export const OPENING_TIME = "10:00 - 19:00";
