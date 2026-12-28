// Sprachunabhängige Daten: Kontakt, Orte, Bilder, Preise, Layout.
// Alle sichtbaren Texte liegen in lib/i18n/dictionaries/*.ts.

/** Kanonische Adresse der Website. hayyberatung.de ohne www leitet hierher um. */
export const SITE_ORIGIN = "https://www.hayyberatung.de";

export const BRAND = {
  name: "HAYY Beratung",
  legalName: "HAYY Psikolojik Danışmanlık",
  // Internationales Format, damit es auch aus dem Ausland verständlich ist.
  phone: "+49 177 3675625",
  phoneHref: "tel:+491773675625",
  whatsapp: "https://wa.me/491773675625",
  email: "info@hayyberatung.de",
  instagram: "https://instagram.com/hayyberatung",
  instagramHandle: "@hayyberatung",
};

/** Umsetzung der Website. Ist url gesetzt, wird der Name zum Link. */
export const STUDIO = {
  name: "Lukan Studio",
  url: "",
};

export type LocationKey = "dreieich" | "mannheim";

/**
 * Präsenzorte. `weekdays` steuert, an welchen Tagen der Kalender diesen Ort
 * überhaupt anbietet (1 = Montag … 6 = Samstag, wie bei Date.getDay()).
 * Donnerstag ist Mannheim-Tag, an allen anderen Tagen ist Dreieich besetzt.
 */
export const LOCATIONS: {
  key: LocationKey;
  city: string;
  street: string;
  zip: string;
  /** Hinweis im Gebäude, steht als eigene Zeile unter der Adresse. */
  building: Record<"tr" | "de" | "en", string>;
  weekdays: number[];
  mapsQuery: string;
}[] = [
  {
    key: "dreieich",
    city: "Dreieich",
    street: "Robert-Bosch-Str. 5B",
    zip: "63303 Dreieich",
    building: { tr: "Gesundheitswelt, 3. kat", de: "Gesundheitswelt, 3. Stock", en: "Gesundheitswelt, 3rd floor" },
    weekdays: [1, 2, 3, 5, 6],
    mapsQuery: "Robert-Bosch-Str. 5B, 63303 Dreieich",
  },
  {
    key: "mannheim",
    city: "Mannheim",
    street: "Rathenaustraße 17",
    zip: "68165 Mannheim",
    building: { tr: "Villa Eden", de: "Villa Eden", en: "Villa Eden" },
    weekdays: [4],
    mapsQuery: "Rathenaustraße 17, 68165 Mannheim",
  },
];

export const LOCATION_BY_KEY = Object.fromEntries(
  LOCATIONS.map((l) => [l.key, l]),
) as Record<LocationKey, (typeof LOCATIONS)[number]>;

/** Satellitenansicht, weil die Praxen in größeren Gebäudekomplexen liegen. */
export function mapEmbedUrl(query: string, lang: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=k&z=18&hl=${lang}&output=embed`;
}

/** Routenplaner, ebenfalls mit Satellitenkarte. */
export function mapDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    query,
  )}&basemap=satellite`;
}

/** Pfade ohne Sprachpräfix. Mit localizedHref(lang, ROUTES.x) verlinken. */
export const ROUTES = {
  home: "/",
  services: "/danismanlik-alanlari",
  process: "/surec",
  about: "/hakkimizda",
  contact: "/iletisim",
  pricing: "/ucretler",
  booking: "/randevu",
  seminars: "/seminer",
  impressum: "/impressum",
  privacy: "/datenschutz",
  payment: "/odeme",
  blog: "/blog",
} as const;

// Preise stehen bewusst HINTER Kontakt: erst erreichbar sein, dann abrechnen.
export const NAV_KEYS = ["services", "process", "about", "blog", "contact", "pricing"] as const;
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

/** Serdar Külçür führt die Beratung und trägt die Website. */
export const FOUNDER = {
  name: "Serdar Külçür",
  photo: "/images/team/serdar-kulcur-portrait.jpg",
  photoPosition: "50% 22%",
};

/** Pädagogin, als kleiner eigener Abschnitt auf "Hakkımızda" (keine Kooperationsrubrik). */
export const PEDAGOGUE = {
  photo: "/images/team/melek-atmaca-cakmak-portrait.jpg",
  photoPosition: "50% 28%",
  website: "https://pedagogmelek.de",
};

export type PlanId = "standart" | "ilk75" | "ilk100" | "online";

/**
 * Eine Sitzung dauert standardmäßig 50 Minuten. Das Erstgespräch ist länger,
 * weil Kennenlernen und Planung Zeit brauchen. Online kostet dasselbe wie vor
 * Ort; die bisherige Website unterscheidet die Preise nicht.
 *
 * Flache Liste für die Preisübersicht auf der Terminseite. Auf der Seite
 * "Ücretler" werden ilk75 und ilk100 zu einer Karte mit Umschalter
 * zusammengefasst (PRICING_CARDS).
 */
export const PRICING: {
  id: PlanId;
  minutes: number;
  /** Betrag in Euro, für Zahlungslink und QR-Codes. */
  amount: number;
  price: string;
}[] = [
  { id: "standart", minutes: 50, amount: 120, price: "120 €" },
  { id: "ilk75", minutes: 75, amount: 180, price: "180 €" },
  { id: "ilk100", minutes: 100, amount: 240, price: "240 €" },
  { id: "online", minutes: 50, amount: 120, price: "120 €" },
];

/**
 * Zahlungsdaten für die Seite /odeme. Leere Felder blenden die jeweilige
 * Zahlungsart aus, statt falsche Daten zu zeigen.
 * paypalMe: nur der Name aus paypal.me/NAME, ohne Link. Ist er gesetzt,
 * gibt es einen PayPal-QR-Code mit Betrag. Sonst wird an paypalEmail gezahlt.
 * Holder in der amtlichen Schreibweise wie bei der Bank (Külcür).
 */
export const PAYMENT = {
  holder: "Serdar Külcür",
  iban: "DE97 5004 0000 0405 3518 00",
  bic: "",
  bank: "Commerzbank",
  paypalMe: "",
  paypalEmail: "hayyberatung@gmail.com",
};

/** Öffentliche Links zur Zahlungsseite erst zeigen, wenn eine Zahlungsart eingetragen ist. */
export const PAYMENT_READY = Boolean(PAYMENT.paypalMe || PAYMENT.paypalEmail || (PAYMENT.holder && PAYMENT.iban));

/** Karten auf der Seite "Ücretler". Mehrere ids = Umschalter in einer Karte. */
export const PRICING_CARDS: { ids: PlanId[]; featured: boolean }[] = [
  { ids: ["standart"], featured: false },
  { ids: ["ilk75", "ilk100"], featured: true },
  { ids: ["online"], featured: false },
];

export const PROCESS_STEPS = ["01", "02", "03", "04"];

/**
 * Notrufnummern für den Hinweis ganz oben im Footer. Die Beschreibungen
 * stehen im Wörterbuch unter footer.emergency.lines, in derselben Reihenfolge.
 */
export const EMERGENCY_NUMBERS: { label: string; href: string }[][] = [
  [{ label: "112", href: "tel:112" }],
  [{ label: "116 117", href: "tel:116117" }],
  [
    { label: "0800 111 0 111", href: "tel:08001110111" },
    { label: "116 123", href: "tel:116123" },
  ],
  [{ label: "030 44 35 09 821", href: "tel:+4930443509821" }],
];

export const OPENING_TIME = "11:00 - 21:00";
