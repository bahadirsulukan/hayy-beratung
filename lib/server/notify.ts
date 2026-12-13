import { BRAND, LOCATION_BY_KEY } from "@/lib/content";
import { formatWhen, type Appointment, type ClientRequest, KIND_LABELS } from "@/lib/admin";

/**
 * Benachrichtigungen per E-Mail (Resend) und WhatsApp (Meta Cloud API).
 *
 * Jeder Kanal ist nur aktiv, wenn seine Schlüssel in .env.local stehen.
 * Fehlt etwas, wird der Kanal still übersprungen. Ein Versandfehler darf nie
 * eine Buchung oder eine Statusänderung scheitern lassen, deshalb wird hier
 * nichts geworfen, nur protokolliert.
 */

// Bei jedem Versand frisch lesen, nicht beim Laden des Moduls: sonst bleibt
// nach einer Änderung an .env.local der alte Wert hängen.
const isDryRun = () => process.env.NOTIFICATIONS_DRY_RUN !== "false";
const siteUrl = () => (process.env.SITE_URL ?? "https://hayyberatung.de").replace(/\/$/, "");

type Lang = "tr" | "de" | "en";
const asLang = (l: string): Lang => (l === "de" || l === "en" ? l : "tr");

export type AppointmentEvent = "received" | "confirmed" | "rejected" | "cancelled";

// ── Versand ──────────────────────────────────────────────────────────────────

async function sendEmail(to: string, subject: string, html: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (isDryRun() || !key || !from) {
    console.log(`[mail${isDryRun() ? ":dry-run" : ":aus"}] an ${to}: ${subject}`);
    return;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, html, text, reply_to: BRAND.email }),
    });
    if (!res.ok) console.error(`[mail] Fehler ${res.status}: ${await res.text()}`);
  } catch (e) {
    console.error("[mail] nicht gesendet:", e);
  }
}

/**
 * WhatsApp darf ein Unternehmen nur mit vorab bei Meta genehmigten Vorlagen
 * anschreiben. Die Vorlagen heißen hayy_<event> und haben drei Platzhalter:
 * {{1}} Name, {{2}} Datum und Uhrzeit, {{3}} Ort.
 */
async function sendWhatsApp(phone: string, event: AppointmentEvent, lang: Lang, params: string[]) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = toE164(phone);
  if (isDryRun() || !token || !phoneId || !to) {
    console.log(`[whatsapp${isDryRun() ? ":dry-run" : ":aus"}] an ${phone}: hayy_${event} (${lang})`);
    return;
  }
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: `hayy_${event}`,
          language: { code: lang },
          components: [
            { type: "body", parameters: params.map((text) => ({ type: "text", text })) },
          ],
        },
      }),
    });
    if (!res.ok) console.error(`[whatsapp] Fehler ${res.status}: ${await res.text()}`);
  } catch (e) {
    console.error("[whatsapp] nicht gesendet:", e);
  }
}

/** Führende 0 gilt als deutsche Nummer, wie bei waLink. */
function toE164(phone: string): string | null {
  let n = phone.replace(/[^\d+]/g, "");
  if (n.startsWith("+")) n = n.slice(1);
  else if (n.startsWith("00")) n = n.slice(2);
  else if (n.startsWith("0")) n = `49${n.slice(1)}`;
  return n.length >= 8 ? n : null;
}

// ── Inhalte ──────────────────────────────────────────────────────────────────

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function place(a: Appointment, lang: Lang): string {
  if (a.session_format === "online") {
    return { tr: "Online görüşme", de: "Online-Gespräch", en: "Online session" }[lang];
  }
  const l = LOCATION_BY_KEY[a.session_format];
  return `${l.street}, ${l.zip} (${l.building})`;
}

const COPY: Record<Lang, Record<AppointmentEvent, { subject: string; lines: string[] }>> = {
  tr: {
    received: {
      subject: "Randevu talebiniz alındı",
      lines: [
        "Randevu talebiniz bize ulaşmıştır. Talebiniz kontrol edildikten sonra size onay bilgisi gönderilecektir.",
        "Bu e-posta henüz bir randevu onayı değildir.",
      ],
    },
    confirmed: {
      subject: "Randevunuz onaylanmıştır",
      lines: [
        "Randevunuz onaylanmıştır. Sizi görmekten memnuniyet duyarız.",
        "Randevunuza katılamayacaksanız lütfen en geç 48 saat önce yazılı olarak bildiriniz; aksi takdirde seans ücreti fatura edilir.",
      ],
    },
    rejected: {
      subject: "Randevu talebiniz hakkında",
      lines: [
        "Talep ettiğiniz saatte maalesef randevu veremiyoruz.",
        "Size uygun başka bir zaman bulmak için web sitemiz üzerinden yeni bir randevu talep edebilir veya bize doğrudan ulaşabilirsiniz.",
      ],
    },
    cancelled: {
      subject: "Randevunuz iptal edilmiştir",
      lines: [
        "Aşağıdaki randevunuz iptal edilmiştir.",
        "Yeni bir randevu için web sitemizi ziyaret edebilir veya bize doğrudan ulaşabilirsiniz.",
      ],
    },
  },
  de: {
    received: {
      subject: "Ihre Terminanfrage ist eingegangen",
      lines: [
        "Vielen Dank, Ihre Terminanfrage ist bei uns eingegangen. Nach der Prüfung erhalten Sie eine Bestätigung.",
        "Diese E-Mail ist noch keine Terminbestätigung.",
      ],
    },
    confirmed: {
      subject: "Ihr Termin ist bestätigt",
      lines: [
        "Ihr Termin ist bestätigt. Wir freuen uns auf Sie.",
        "Falls Sie den Termin nicht wahrnehmen können, sagen Sie bitte spätestens 48 Stunden vorher schriftlich ab; andernfalls wird das Honorar in Rechnung gestellt.",
      ],
    },
    rejected: {
      subject: "Zu Ihrer Terminanfrage",
      lines: [
        "Zu der gewünschten Zeit können wir Ihnen leider keinen Termin anbieten.",
        "Gern können Sie über unsere Website einen anderen Termin anfragen oder uns direkt kontaktieren.",
      ],
    },
    cancelled: {
      subject: "Ihr Termin wurde abgesagt",
      lines: [
        "Der folgende Termin wurde abgesagt.",
        "Für einen neuen Termin besuchen Sie gern unsere Website oder kontaktieren Sie uns direkt.",
      ],
    },
  },
  en: {
    received: {
      subject: "We have received your appointment request",
      lines: [
        "Thank you, we have received your appointment request. You will receive a confirmation once it has been reviewed.",
        "This e-mail is not yet a confirmation.",
      ],
    },
    confirmed: {
      subject: "Your appointment is confirmed",
      lines: [
        "Your appointment is confirmed. We look forward to seeing you.",
        "If you cannot attend, please cancel in writing at least 48 hours in advance; otherwise the session fee will be charged.",
      ],
    },
    rejected: {
      subject: "About your appointment request",
      lines: [
        "Unfortunately we cannot offer an appointment at the requested time.",
        "You are welcome to request another time on our website or contact us directly.",
      ],
    },
    cancelled: {
      subject: "Your appointment has been cancelled",
      lines: [
        "The following appointment has been cancelled.",
        "For a new appointment, please visit our website or contact us directly.",
      ],
    },
  },
};

const LABELS: Record<Lang, { hello: string; when: string; where: string; duration: string; minutes: string; regards: string; book: string }> = {
  tr: { hello: "Sayın", when: "Tarih", where: "Yer", duration: "Süre", minutes: "dakika", regards: "Saygılarımızla", book: "Randevu talep et" },
  de: { hello: "Guten Tag", when: "Termin", where: "Ort", duration: "Dauer", minutes: "Minuten", regards: "Herzliche Grüße", book: "Termin anfragen" },
  en: { hello: "Dear", when: "Date", where: "Place", duration: "Length", minutes: "minutes", regards: "Best regards", book: "Request an appointment" },
};

/** Schlichtes, mailclient-taugliches HTML: Tabellen-Layout, Inline-Styles. */
function layout(greeting: string, paragraphs: string[], details: [string, string][], footer: string, cta?: { href: string; label: string }) {
  const p = paragraphs
    .map((t) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#3d4451">${esc(t)}</p>`)
    .join("");
  const rows = details
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;font-size:14px;color:#7a8190;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;font-size:14px;color:#2b3440;font-weight:600">${esc(v)}</td></tr>`,
    )
    .join("");
  const button = cta
    ? `<p style="margin:22px 0 0"><a href="${esc(cta.href)}" style="display:inline-block;background:#2f6da2;color:#fff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 22px;border-radius:999px">${esc(cta.label)}</a></p>`
    : "";
  return `<!doctype html><html><body style="margin:0;background:#faf7f2;font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:18px;padding:32px">
<tr><td>
<p style="margin:0 0 22px;font-size:13px;letter-spacing:.12em;color:#2f6da2;font-weight:700">HAYY BERATUNG</p>
<p style="margin:0 0 16px;font-size:16px;color:#2b3440">${esc(greeting)}</p>
${p}
${rows ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 6px;border-top:1px solid #ece7df;padding-top:10px">${rows}</table>` : ""}
${button}
<p style="margin:26px 0 0;font-size:14px;line-height:1.6;color:#3d4451">${esc(footer).replace(/\n/g, "<br>")}</p>
</td></tr></table>
<p style="margin:16px 0 0;font-size:12px;color:#9aa0ab">${esc(BRAND.legalName)} · ${esc(BRAND.phone)} · ${esc(BRAND.email)}</p>
</td></tr></table></body></html>`;
}

// ── Öffentliche Funktionen ───────────────────────────────────────────────────

/** Nachricht an die Person, die den Termin angefragt hat. */
export async function notifyClient(a: Appointment, event: AppointmentEvent) {
  const lang = asLang(a.locale);
  const c = COPY[lang][event];
  const l = LABELS[lang];
  const when = formatWhen(a.requested_date, a.requested_time, lang);
  const where = place(a, lang);
  const greeting = `${l.hello} ${a.client_name},`;
  const footer = `${l.regards}\nHAYY Beratung`;
  const cta =
    event === "rejected" || event === "cancelled"
      ? { href: `${siteUrl()}/${lang}/randevu`, label: l.book }
      : undefined;

  const duration = `${a.session_minutes ?? 50} ${l.minutes}`;
  const html = layout(greeting, c.lines, [[l.when, when], [l.duration, duration], [l.where, where]], footer, cta);
  const text = [greeting, "", ...c.lines, "", `${l.when}: ${when}`, `${l.duration}: ${duration}`, `${l.where}: ${where}`, "", footer].join("\n");

  await Promise.all([
    sendEmail(a.email, c.subject, html, text),
    sendWhatsApp(a.phone, event, lang, [a.client_name, when, where]),
  ]);
}

/** Kurze Info an die Beratung, immer auf Türkisch. */
export async function notifyCounselorAppointment(a: Appointment) {
  const to = process.env.COUNSELOR_EMAIL;
  if (!to) return;
  const when = formatWhen(a.requested_date, a.requested_time, "tr");
  const subject = `Yeni randevu talebi: ${a.client_name}, ${when}`;
  const details: [string, string][] = [
    ["Danışan", a.client_name],
    ["Tarih", when],
    ["Süre", `${a.session_minutes ?? 50} dakika${(a.session_minutes ?? 50) > 50 ? " (ilk görüşme)" : ""}`],
    ["Yer", place(a, "tr")],
    ["Telefon", a.phone],
    ["E-posta", a.email],
    ...(a.notes ? ([["Not", a.notes]] as [string, string][]) : []),
  ];
  const html = layout("Yeni bir randevu talebi var.", ["Onaylamak veya reddetmek için yönetim panelini açın."], details, "HAYY Beratung", {
    href: `${siteUrl()}/admin`,
    label: "Yönetim panelini aç",
  });
  const text = [subject, "", ...details.map(([k, v]) => `${k}: ${v}`), "", `${siteUrl()}/admin`].join("\n");
  await sendEmail(to, subject, html, text);
}

/** Anfrage über Kontakt-, Seminar- oder Wunschtermin-Formular. */
export async function notifyRequest(r: Pick<ClientRequest, "kind" | "name" | "email" | "phone" | "message" | "locale">) {
  const lang = asLang(r.locale);
  const counselor = process.env.COUNSELOR_EMAIL;

  const jobs: Promise<void>[] = [];
  if (counselor) {
    const subject = `${KIND_LABELS[r.kind]}: ${r.name}`;
    const details: [string, string][] = [
      ["Ad", r.name],
      ["E-posta", r.email],
      ...(r.phone ? ([["Telefon", r.phone]] as [string, string][]) : []),
    ];
    const html = layout(`${KIND_LABELS[r.kind]} geldi.`, [r.message], details, "HAYY Beratung", {
      href: `${siteUrl()}/admin`,
      label: "Yönetim panelini aç",
    });
    jobs.push(sendEmail(counselor, subject, html, [subject, "", r.message, "", ...details.map(([k, v]) => `${k}: ${v}`)].join("\n")));
  }

  const ack = {
    tr: { s: "Mesajınız alındı", t: "Mesajınız bize ulaşmıştır. En kısa sürede size dönüş yapılacaktır." },
    de: { s: "Ihre Nachricht ist eingegangen", t: "Vielen Dank, Ihre Nachricht ist bei uns eingegangen. Wir melden uns so bald wie möglich." },
    en: { s: "We have received your message", t: "Thank you, we have received your message and will get back to you as soon as possible." },
  }[lang];
  const l = LABELS[lang];
  const greeting = `${l.hello} ${r.name},`;
  const footer = `${l.regards}\nHAYY Beratung`;
  jobs.push(sendEmail(r.email, ack.s, layout(greeting, [ack.t], [], footer), [greeting, "", ack.t, "", footer].join("\n")));

  await Promise.all(jobs);
}
