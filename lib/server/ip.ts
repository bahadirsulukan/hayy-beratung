import { createHash } from "crypto";
import { headers } from "next/headers";

/**
 * IP nur gehasht weitergeben. Das reicht fürs Rate-Limit und vermeidet,
 * dass eine personenbeziehbare Adresse in der Datenbank landet.
 */
export async function ipHash(): Promise<string> {
  const h = await headers();
  const raw =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const salt = process.env.RATE_LIMIT_SALT ?? "hayy-beratung";
  return createHash("sha256").update(`${salt}:${raw}`).digest("hex");
}
