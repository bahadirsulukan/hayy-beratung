import { z } from "zod";
import { LOCALES } from "./i18n/config";
import type { Dict } from "./i18n/dictionaries/tr";

/**
 * Drei Formulare, eine Tabelle: Terminanfragen für Zeiten außerhalb des
 * Kalenders, Seminaranfragen und allgemeine Nachrichten. Der Admin-Bereich
 * sieht sie dadurch in einer gemeinsamen Liste.
 */
export const REQUEST_KINDS = ["availability", "seminar", "contact"] as const;
export type RequestKind = (typeof REQUEST_KINDS)[number];

export type RequestErrors = Dict["forms"]["errors"];

const phoneRule = z
  .string()
  .trim()
  .max(40)
  .regex(/^[0-9+\s()/-]*$/, "phone");

export function makeRequestSchema(kind: RequestKind, e: RequestErrors) {
  const base = {
    kind: z.literal(kind),
    locale: z.enum(LOCALES),
    name: z.string().trim().min(2, e.name).max(120),
    email: z.email(e.email).max(180),
    message: z.string().trim().min(5, e.message).max(2000),
    consent: z.literal(true, { message: e.consent }),
  };

  if (kind === "seminar") {
    return z.object({
      ...base,
      organization: z.string().trim().min(2, e.organization).max(160),
      participants: z.string().trim().max(60).optional().or(z.literal("")),
      phone: z.string().trim().min(6, e.phone).max(40).regex(/^[0-9+\s()/-]+$/, e.phoneFormat),
    });
  }

  if (kind === "availability") {
    return z.object({
      ...base,
      organization: z.literal("").optional(),
      participants: z.literal("").optional(),
      phone: z.string().trim().min(6, e.phone).max(40).regex(/^[0-9+\s()/-]+$/, e.phoneFormat),
    });
  }

  // Allgemeine Nachricht: Telefon ist freiwillig, E-Mail reicht zum Antworten.
  return z.object({
    ...base,
    organization: z.literal("").optional(),
    participants: z.literal("").optional(),
    phone: phoneRule.optional().or(z.literal("")),
  });
}

export type RequestInput = {
  kind: RequestKind;
  locale: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  organization?: string;
  participants?: string;
  consent: boolean;
};

export type RequestResult =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export function translateRequestError(message: string, e: RequestErrors): string {
  if (message.includes("RATE_LIMIT")) return e.rateLimit;
  return e.generic;
}
