# HAYY Beratung — Agent Prompts

Copy-paste prompts per phase. Switch model with `/model <id>` before pasting.

| Phase | Task | Agent | Model |
|---|---|---|---|
| 1 | Homepage build | Claude Code + `design-taste-frontend` | `claude-opus-5` |
| 2 | Copy TR/DE/EN | `general-purpose` subagent | `claude-sonnet-5` |
| 3 | Booking system | Claude Code | `claude-opus-5` |
| 4 | Admin PWA | Claude Code | `claude-opus-5` |
| 5 | Notifications | Claude Code | `claude-sonnet-5` |
| 6 | Subpages + SEO + Legal | `general-purpose` subagent | `claude-sonnet-5` |
| 7 | Final review | `/code-review` | own |

**Why this split:** Opus 5 handles architecture, security boundaries (RLS, race conditions)
and dense UI composition — work where a mistake is expensive. Sonnet 5 handles copywriting,
templating, page duplication and integration glue — work where the pattern is already fixed
and throughput matters.

---

## Phase 1 — Homepage Build
`/model claude-opus-5`

```
Load the design-taste-frontend skill, then build the HAYY Beratung homepage in the
Next.js 16 project at cinematic-websites/hayy-beratung, following the 7 approved design
boards in animation-pipeline/output/hayy/boards/ as layout reference.

Sections in order: Navbar, Hero, Trust bar (VFP · Moodist · Dreieich & Mannheim),
Services (6 cards), Process (4-step timeline connected by a leafy branch line referencing
the tree logo), Team (2 portrait cards with credential lines + partner logo bar), Pricing
(2 cards: Standard 50min/100€, Erstgespräch 100min/200€ highlighted), Booking CTA section,
Footer with Impressum/Datenschutz links.

Rules: use the existing @theme tokens in globals.css (cream/dusty-blue/sand/ink palette,
Fraunces display + Figtree body). Use the AI room photos from public/images/ (room-*.jpg,
chairs-*.jpg, light-linen-*.jpg). All UI text in correct Turkish (the boards contain
AI-gibberish text — ignore it, write real copy). Animations: only soft fade-up on scroll
via IntersectionObserver, 0.6s ease-out, no GSAP showpieces. Fully responsive, mobile-first.
No dark mode. Verify in the browser at port 3012 before finishing.
```

---

## Phase 2 — Copy in TR / DE / EN
`/model claude-sonnet-5`

```
Use a general-purpose subagent to write the complete website copy for HAYY Beratung
(hayyberatung.de), a Turkish-language psychological counseling practice in Dreieich and
Mannheim, Germany, run by Serdar Külçür (VFP member, Moodist Academy representative in
Germany) and Melek Atmaca Çakmak (M.A. Education, Goethe University Frankfurt,
child/youth/family counselor).

Deliver copy in three languages (Turkish primary, then German, then English) for: hero
headline and subline, 6 service descriptions (couples/marriage/family, child and youth,
business coaching, grief and loss, individual counseling and coaching, hypnosis), the
4-step process, about/team bios, the pricing section (50 min / 100€ standard session,
100 min / 200€ initial consultation, cash / PayPal / bank transfer, 48-hour cancellation
policy), booking-flow microcopy, and the footer.

CRITICAL legal constraint (German Heilpraktikergesetz): this practice offers
"psychologische Beratung", NOT "Psychotherapie". Never promise treatment, healing, or
the therapy of illnesses. Keep Beratung / counseling / danışmanlık language throughout.
Tone: warm, calm, trustworthy, professional — never salesy, never clinical.

Output a single structured JSON dictionary ready for next-intl: top-level keys per locale
(tr, de, en), nested keys per section. Write it to lib/i18n/messages.json.
```

---

## Phase 3 — Booking System (Supabase)
`/model claude-opus-5`

```
Implement the booking system for hayy-beratung, reusing the architecture pattern from the
kendirci-barber project (Supabase + Next.js server actions).

Data model: appointments (id, client_name, email, phone, service_type, session_format
[online | dreieich | mannheim], requested_date, requested_time, status [pending | confirmed
| rejected | cancelled], notes, locale, created_at), availability (weekday, start_time,
end_time, location), blocked_slots (date, start_time, end_time, location, reason).

Client flow — 3 steps, matching board 06-randevu.png: (1) pick a service, (2) pick a date
and a time slot from real availability with an Online / Dreieich / Mannheim toggle,
(3) contact details plus a consent checkbox (KVKK/DSGVO). On submit, insert the row as
pending, trigger the counselor notification, and show a calm confirmation screen explaining
that the request will be confirmed via SMS and email.

Constraints: validate server-side with zod, prevent double-booking at the database level
(unique constraint plus a transactional check, not just a client-side guard), rate-limit
the submit action by IP, and write RLS policies so anonymous users can only insert pending
requests and can never read any appointment rows. No payment integration in this phase.
```

---

## Phase 4 — Admin PWA (mobile-first)
`/model claude-opus-5`

```
Build the admin panel for hayy-beratung at /admin as a mobile-first PWA, matching board
07-admin-mobile.png: greeting header with today's date, pending-request cards at the top
with large green "Onayla" and neutral gray "Reddet" buttons, today's schedule as a vertical
timeline with location badges (Online / Dreieich / Mannheim), and a bottom tab bar
(Takvim, Talepler, Danışanlar, Ayarlar).

Auth: Supabase email and password, a single admin user, middleware-protected /admin routes.
Features: approve or reject in one tap (status update plus notification trigger), a weekly
calendar view, an availability editor (working hours per location, block individual slots),
and a client list with appointment history.

Add manifest.json and icons so it installs to the home screen as a PWA. Minimum 48px touch
targets, the same HAYY palette as the public site, and optimistic UI updates so a tap feels
instant on a slow mobile connection.
```

---

## Phase 5 — Notifications (Email + SMS/WhatsApp)
`/model claude-sonnet-5`

```
Add the notification layer to hayy-beratung using Next.js route handlers.

On a new pending appointment, notify the counselor by email (Resend) and optionally by
WhatsApp (Twilio template message). On approval, send the client a confirmation email
(Resend, branded HTML template in the HAYY palette containing date, time, location or
online link, and the cancellation policy) plus an SMS via Twilio. On rejection, send a
polite email offering alternative slots.

All templates trilingual (TR / DE / EN), selected by the locale stored on the appointment
row. Keep every secret in environment variables. Add a NOTIFICATIONS_DRY_RUN flag that logs
payloads instead of sending, so local development never messages a real person. Document
all required environment variables in README.md.
```

---

## Phase 6 — Subpages + SEO + Legal
`/model claude-sonnet-5`

```
Use a general-purpose subagent to create the remaining pages for hayy-beratung: 6 service
detail pages (one per counseling area, each with a hero, a "who is this for" list, the
process, an FAQ accordion, and a booking CTA), Hakkımızda, İletişim (Google Maps embeds for
Robert-Bosch-Str. 5B, 63303 Dreieich and Gryphiusweg 38, 68307 Mannheim), an Im Notfall page
(German crisis hotlines: Telefonseelsorge 0800 111 0 111, emergency 112, with a clear note
that this website is not for emergencies), plus Impressum and Datenschutzerklärung
(DSGVO-compliant draft text, clearly marked as requiring lawyer review).

SEO: per-page metadata in all three locales, hreflang alternates, JSON-LD (LocalBusiness,
Person, FAQPage), sitemap.xml and robots.txt. Target keywords: "türkischer Psychologe
Frankfurt", "türkische psychologische Beratung Mannheim", "Almanya'da Türkçe psikolog".
Internal-link every service page to the booking flow.
```

---

## Phase 7 — Final Review
`/code-review`

```
Review the hayy-beratung codebase end to end before client handoff. Check the booking flow
for race conditions and validation gaps. Verify the RLS policies actually block cross-client
reads rather than merely appearing to. Confirm all three locales render with no missing keys
and no mixed-language pages. Run Lighthouse on mobile, targeting 90+ performance and 100
accessibility. Verify keyboard navigation and screen-reader labels on the booking form.
Confirm there are no console errors. Finally, check that no "Therapie" or "Heilung" wording
slipped into the German copy, since that would breach the Heilpraktikergesetz constraint.
```

---

## Image generation (run as needed)

| Task | Command / Model |
|---|---|
| New room / atmosphere frame | `npm run imagegen -- hayy` (Imagen 4, master-referenced) |
| New board or variation | `npx tsx --env-file=.env agents/boards-hayy.ts` (gemini-2.5-flash-image) |
| Hero scroll video (A→B) | `npm run videogen -- hayy` (Kling) |
| Portrait cleanup (real photos) | gemini-2.5-flash-image, prompt below |

```
Keep this exact person and face completely unchanged. Only: replace the background with a
softly blurred warm counseling room in dusty blue and cream tones, correct the lighting to
soft diffused window light, professional but warm portrait grade. Do not alter facial
features, skin, hair or expression in any way.
```

---

## Execution order

```
Phase 1 ──► Phase 3 ──► Phase 4 ──► Phase 5
   │                                    │
   └── Phase 2 (parallel) ── Phase 6 (parallel) ──► Phase 7
```

Phases 2 and 6 can run as parallel subagents. Phases 1, 3, 4, 5 must run in sequence
because each builds on the previous one.
