/**
 * Einwilligung für externe Inhalte (derzeit nur Google Maps).
 *
 * Die Wahl liegt im localStorage und wird über ein eigenes Window-Event
 * verteilt, damit Banner und Karten auf derselben Seite sofort reagieren,
 * ohne dass ein Context-Provider durch das ganze Layout gezogen werden muss.
 */

export const CONSENT_KEY = "hayy-consent";
export const CONSENT_EVENT = "hayy-consent-change";

export type ConsentValue = "all" | "essential";

export function readConsent(): ConsentValue | null {
  // Kann im Privatmodus oder bei gesperrten Website-Daten werfen.
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: ConsentValue): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Ohne Speicher gilt die Wahl nur für diese Seitenansicht.
  }
  window.dispatchEvent(new CustomEvent<ConsentValue>(CONSENT_EVENT, { detail: value }));
}
