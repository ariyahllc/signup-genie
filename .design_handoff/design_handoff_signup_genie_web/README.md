# Handoff: Signup Genie — Web App (B2B restyle · AI Create, Shareable Events, Pricing & Payments)

## Overview
Signup Genie is a volunteer & fundraiser platform. This handoff covers the **responsive desktop web app**. It mirrors the mobile app's flows and adds three headline features:

1. **AI Create** — a full-screen, chrome-free conversational builder. The organizer types one sentence ("Create a volunteer event on July 22, 2026, 4pm–9pm, at location: Coco Beach"); the assistant parses date/time/location and asks the remaining details as clickable chips (roles, headcount, donations, reminder channels), then produces a publishable event. This is the primary marketing feature.
2. **Shareable event** — after publishing (from AI **or** the manual form), a Share screen with a copyable sign-up link, social share buttons (WhatsApp, Messenger, Facebook, X, Email), and a scannable **QR code**.
3. **Pricing & payments** — a 4-tier pricing page (Individual / Small business / Large / Enterprise) with a monthly/annual toggle, plus **Stripe** and **Zelle** as money-collection options on the Create form and the Sponsor checkout.

The web app is a single-page app with a persistent left **sidebar** + top **bar** and a swappable content region. It has two color themes (Twilight = dark, Dawn = light) toggled in the sidebar.

> **This version is a B2B visual restyle** of the earlier warm/glassy prototype. The information architecture, screens, flows and copy are unchanged; the **visual language was reworked to read as a trustworthy SaaS product**: a professional serif/sans pairing (Newsreader + Inter), a single **solid forest-green** brand accent (no rainbow gradients), sharper 16px card corners, and muted, desaturated imagery gradients. Any older doc describing sage→butter gradients, Alegreya/Plus Jakarta Sans, or 26–28px radii is **superseded** by this README.

## Delight layer (v3) — Genie coin, depth, roster export
Three additions layered on top of the core app to make it memorable and MVP-ready:

### 1. Genie coin — AI-create launcher (floating FAB)
- A fixed **gold medallion** at `bottom:34px; right:34px` (z-index 60) holding a circular **Genie portrait** (`uploads/Gemini_Generated_Image_rar1gbrar1gbrar1.png`, `object-fit:cover; object-position:50% 20%`, clipped to a circle). Gentle float via `@keyframes sgCoinFab` (translateY 0→-8px, rotate −6°→−2°, 6s). Soft neutral shadow only — `0 18px 32px -12px rgba(20,25,20,.5), 0 5px 12px -5px rgba(20,25,20,.35)` (no coloured/embossed rim).
- To its left, a glass label pill: **"Describe it. Genie builds it. ✨"** + "One sentence → a live sign-up page".
- Click → opens AI Create (`goAI`). Shown on every shell view; hidden on the AI fullscreen. The Genie is a **brand mascot** — swap for final art; keep it head-and-shoulders, forest-green skin + gold, plain background so it reads inside the circle.

### 2. Subtle 3D on hero cards
- The **home featured card** and **event-detail hero** tilt gently on hover: `transform:perspective(1100px) rotateX(2.5deg) rotateY(-3.5deg) translateY(-5px)` + deepened shadow, `transition ~.5s cubic-bezier(.2,.7,.3,1)`. Deliberately restrained — depth, not a gimmick. The floating "sun" orb keeps its `sgFloat` animation.

### 3. Volunteer roster export (Share screen)
- An **"Export sign-ups as they come in"** card with a live count and three actions:
  - **Google Sheets** — opens `https://sheets.new`; in production push the roster live via the Google Sheets API (Gmail OAuth).
  - **Excel** — generates a real `.xls` (HTML-table blob, `application/vnd.ms-excel`) download.
  - **CSV** — generates a real `.csv` blob download.
- Columns: **Name, Role, Shift, Email**. In production, back with the live sign-up table and stream new rows into the connected sheet.

## About the Design Files
The file in this bundle (`Signup Genie Web.dc.html`) is a **design reference created in HTML** — an interactive prototype showing the intended look, layout, and behavior. It is **not production code to copy directly**; it renders through a small proprietary runtime (`support.js`) that you should **not** port.

Your task is to **recreate this design in the target codebase's environment** using its established patterns and libraries. For a greenfield project, **React + TypeScript** (Vite/Next) is a strong fit — the UI is component-driven with light client state, solid-color theming via CSS variables, and a couple of signature interactions. Use the platform's router for view switching and a real backend for events, sign-ups, payments, and AI.

> The AI conversation in the prototype is a **front-end mock**: a scripted question flow plus regex entity extraction. In production, replace it with a real LLM call (server-side) that returns structured event fields + the next clarifying question. The QR uses the `qrcode-generator` npm library.

## Fidelity
**High-fidelity (hifi).** Colors, typography, spacing, radii, shadows, the sponsor-slider interaction, the AI chat, and the share/QR screen are final. Recreate faithfully using the codebase's component + styling system. Exact values are in **Design Tokens** and inline per screen below.

---

## Theming
Two themes, switchable at runtime (sidebar toggle). **Default is Twilight (dark)** — the prototype's `theme` prop defaults to `twilight`. Implement themes as **CSS custom properties** set on a root wrapper; every surface reads `var(--token)`. Switching = swap the variable set. Tokens that change between themes are given below.

| CSS var | Twilight (dark · default) | Dawn (light) |
|---|---|---|
| `--bg` | `radial-gradient(130% 90% at 18% 0%,#1C2622,#141C18 55%,#0F1512)` | `radial-gradient(130% 90% at 18% 0%,#FBFAF7,#F3F0E8)` |
| `--panel` | `#17211C` | `#FFFFFF` |
| `--text` | `#EDEBE3` | `#17211C` |
| `--muted` | `rgba(237,235,227,.62)` | `rgba(23,33,28,.60)` |
| `--faint` | `rgba(237,235,227,.42)` | `rgba(23,33,28,.42)` |
| `--glass` (panel fill) | `rgba(255,255,255,.05)` | `#FFFFFF` |
| `--glassbd` (border) | `rgba(255,255,255,.12)` | `#E4E0D6` |
| `--accent` (CTA / active fill) | `#3C7A5E` **(solid)** | `#1E4D3A` **(solid)** |
| `--accentText` (on accent) | `#0F1512` | `#FBFAF7` |
| `--active` (active nav text) | `#8FC3AA` | `#1E4D3A` |
| `--deep` (accent text/icon on surfaces) | `#9DB6A8` | `#1E4D3A` |
| `--shadow` | `0 1px 2px rgba(0,0,0,.4), 0 18px 44px -20px rgba(0,0,0,.6)` | `0 1px 2px rgba(20,25,20,.05), 0 18px 42px -24px rgba(20,25,20,.30)` |
| `--sidebar` (bar bg) | `rgba(15,21,18,.78)` | `rgba(251,250,247,.82)` |

**Key restyle notes:**
- **`--accent` is now a single solid color, not a gradient.** Everywhere the old design used `linear-gradient(135deg,#7BA68A,#F5D58F)` / `(#D08770,#A8593F)`, use the flat forest green above. This includes CTAs, the active nav pill fill, the avatar, the sponsor-amount text fill, and progress bars.
- In **Dawn**, glass panels are **opaque white `#FFFFFF`** with a warm hairline border `#E4E0D6` (not translucent). In **Twilight** they stay translucent (`rgba(255,255,255,.05)`).
- The prototype omits `backdrop-filter` on the sidebar/header (nothing scrolls beneath them). Add blur if you like.

## Fonts
- **Body / UI:** **Inter** (400, 500, 600, 700). Fallback system-ui / sans-serif.
- **Headlines & big numbers:** **Newsreader** (optical-size serif; weights 400/500/600, used at **400**). Screen titles (H1/H2), event titles, prices, the sponsor amount, stat numbers. This soft-but-editorial serif at regular weight carries the premium/trustworthy feel — never bold it.
- **Also loaded:** **Source Serif 4** (opsz 400/500) is linked and available for numeric/tabular use; the current screens render headings in Newsreader.
- Google Fonts link used: `Inter:wght@400;500;600;700` · `Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600` · `Source+Serif+4:opsz,wght@8..60,400;8..60,500`.

---

## App Shell

### Sidebar (256px, fixed, full height)
- Brand row: **34px logo square** — `linear-gradient(140deg,#1E4D3A,#2E6A50)`, radius 10, cream star glyph (stroke `#EDEBE3`) — + "Signup Genie" (800/15px) + "Volunteer & fundraise" (11px muted).
- `MENU` label (10.5px/700/.14em/faint), then nav items (`a`, 11px 12px pad, radius 13, gap 13 icon→label, 14.5px/600): **Home, Discover events, My signups, Profile, Pricing**. Active item: `color:var(--active); background:var(--glass)`; inactive `color:var(--muted); background:transparent`. Icons: home, calendar, ticket, user, price-tag (Lucide/Feather line, ~1.8–1.9 stroke).
- **Create with AI** primary button (marketing): **solid `#1E4D3A`**, text `#EDEBE3`, radius 15, sparkle glyph in a `rgba(255,255,255,.15)` tile; sub-label "Describe it — Genie builds it" (10.5px/600/opacity .72). Shadow `0 14px 30px -10px rgba(123,166,138,.7)`. (Note: no longer a multi-stop gradient.)
- **New event manually** secondary button below: outline (`1px var(--glassbd)`), muted text, plus icon.
- Spacer, then `MODE` label + Volunteer/Organize segmented pill (radius 99; active segment `--accent`/`--accentText`; selecting **Organize** jumps to Create).
- Theme toggle row (radius 14, glass): accent-tile icon (moon in Twilight / sun in Dawn) + "Twilight"/"Dawn" + "Tap to switch".

### Top bar
- Search field (max-width 460, glass, radius 14): search icon + "Search events & causes" placeholder (muted).
- Spacer, bell icon button (42px, glass, radius 12), user chip (glass pill: "Maya Ellison" / "Bayshore" right-aligned + 38px `--accent` avatar "M").

### Content region
- Vertically scrollable (`.sg-scr`); each view is a centered column, content max-width ~900–1180px, padding ~40px 44px. View chosen by app state (`view`). **AI Create replaces the whole shell (fullscreen)**; all other views render inside the shell content region.

---

## Views

### 1. Home / Discover
- Greeting (14px muted: "Good evening"/"Good morning" by theme) + Newsreader 40px "Find a way to help."
- **AI promo banner** (clickable → AI Create): radius 20, tinted fill `linear-gradient(110deg,rgba(30,77,58,.12),rgba(30,77,58,.05))`, `--glassbd` border; 46px `linear-gradient(140deg,#1E4D3A,#2E6A50)` sparkle tile + "Create an event with AI" (800/16) + sub copy (13px muted) + "Try it →" `--accent` chip.
- 2-col grid (`1.6fr 1fr`, gap 24): **Featured card** (radius **16**, hero gradient `linear-gradient(150deg,#274036,#17211C 72%)` with floating muted-sun glow `radial-gradient(circle,#D9BE86,#9A6A2F)` (soft glow `rgba(201,164,94,.45)`); "✦ FEATURED FUNDRAISER" pill; bottom scrim `linear-gradient(0deg,rgba(20,12,6,.72),transparent)`; "JULY 22–26 · BAYSHORE", Newsreader 32 "Sonshine Cove VBS", 8px progress bar at 66% `linear-gradient(90deg,#2E6A50,…)`, "$5,240 raised / of $8,000 goal"). Right column: **Your Impact** glass tile (42 Hours / 8 Events / $640 Raised, Newsreader 34) + **Sponsor a child** glass tile (→ Sponsor).
- "Near you" section label + "See all events →" (→ Discover); responsive card grid (`repeat(auto-fill,minmax(270px,1fr))`, gap 20) of event cards.

### 2. Discover events
- Newsreader 36 "Discover events" + filter chips (All active `--accent`; Volunteer / Fundraiser / This week glass).
- Card grid (`repeat(auto-fill,minmax(280px,1fr))`, gap 22). Each card (radius 22, glass, hover `translateY(-4px)`): 126px **muted gradient thumbnail** (per-category) + category pill; body: Newsreader 21 title, map-pin + location (13px muted), when + spots (spots in `--deep`/700). Cards → Event detail.
- Sample events (title, category, where, when, spots, **restyled thumbnail gradient**):
  - Beach Cleanup Morning · ENVIRONMENT · Bayshore Pier · Sat 8:00 AM · 6 spots · `linear-gradient(140deg,#1E4D3A,…)`
  - Food Bank Sorting · COMMUNITY · Downtown Hub · Sun 1:00 PM · 12 spots · `linear-gradient(140deg,#9A6A2F,#5A3A1…)`
  - Sonshine Cove VBS · FUNDRAISER · Cove Church · Jul 22–26 · $5,240 of $8,000 · `linear-gradient(140deg,#274036,#17211C)`
  - Park Tree Planting · ENVIRONMENT · Willow Park · Sat 10:00 AM · 20 spots · `linear-gradient(140deg,#2E6A50,#1E…)`
  - Senior Center Lunch · COMMUNITY · Maple Center · Fri 12:00 PM · 4 spots · `linear-gradient(140deg,#7A4A5A,#4A2…)`
  - Shelter Supply Drive · FUNDRAISER · Eastside · Ongoing · $1,800 of $3,000 · `linear-gradient(140deg,#46395A,#7A4A5A)`
  > All thumbnails are muted/desaturated (140deg two-stop). Category palette: environment = green, community = amber/brown, fundraiser = deep green, plus muted plum/rose for variety.

### 3. Event detail
- Back link. 2-col grid (`1.5fr 1fr`, gap 30). Left: 300px hero gradient `linear-gradient(150deg,#274036,#17211C 72%)` + muted sun glow (radius **16**); two tag pills (FUNDRAISER `bg rgba(30,77,58,.12)`, VOLUNTEERS NEEDED `bg rgba(30,77,58,.14)`, text `--deep`); Newsreader 38 "Sonshine Cove Vacation Bible School"; description paragraph (15px/1.7 muted, max 600); "Ways to help" label + 2-col dot rows (Craft station helper, Snack & hospitality).
- Right: **sticky action card** (radius **16**, glass): calendar row "July 22–26 · 9:00 AM–12:00 PM", map-pin row "Cove Community Church, Bayshore"; 8px progress at 66%; "$5,240 / of $8,000"; primary **Sign up to help** (→ Pick a Shift); secondary **Sponsor a child** (→ Sponsor).

### 4. Sponsor (fundraiser slider) — signature interaction
- Back link, "SPONSOR A CHILD" eyebrow (`--deep`), Newsreader 34 "You choose the amount that feels right".
- **Amount card** (radius **16**, glass, centered): "Your sponsorship"; **Newsreader 76px amount** with `--accent` (solid forest green) text fill (`background:var(--accent); -webkit-background-clip:text; -webkit-text-fill-color:transparent`); custom slider below.
- **Slider**: 8px track (`--glassbd`), filled portion `--accent` sized to value, 26px white round thumb w/ shadow, an invisible `<input type=range min=10 max=500 step=5>` overlay drives it. End labels $10 / $500. Fill % = `(amount − 10) / 490 × 100`.
- Quick chips $25 / $50 / $100 / $250 (set exact amount). Impact banner (forest-green-tinted `rgba(30,77,58,.10)`, border `rgba(30,77,58,.22)`, heart icon) with **live impact copy** (thresholds below). Fee toggle "Cover the small processing fee" (default ON; knob fills `--deep`).
- **Pay with**: "PAY WITH" eyebrow + two chips — **Card** (badge "stripe" on `#635BFF`) and **Zelle** (badge "Z" on `#6D1ED4`). Selected chip uses `--accent`/`--accentText`; unselected glass. Default `stripe`.
- Sticky CTA: label = `stripe → "Sponsor $<amt>"`, `zelle → "Continue with Zelle · $<amt>"`. → My signups.

**Sponsor impact copy** (pure function of amount):
| Amount | Copy |
|---|---|
| < $25 | Buys a bundle of craft supplies for one child. |
| $25–59 | Covers snacks for a full station for the week. |
| $60–119 | Sponsors a week of crafts & games for one child. |
| $120–249 | Funds a child's full VBS scholarship — a spot kept free. |
| $250–399 | Sponsors two children plus their supplies for the week. |
| ≥ $400 | Sponsors a whole family and helps stock the whole camp. |

### 5. Pick a Shift
- Back link, "Sonshine Cove VBS" subtitle, Newsreader 34 "Pick your shift". Day selector: 5 tiles MON 22…FRI 26 (selected = `--accent`/`--accentText`, else glass). Shift cards (radius 20):
  - Craft station helper — selectable, selected = `rgba(30,77,58,.12)` fill + `1.5px var(--deep)` border + filled check; clock "9:00–10:30 AM · 3 spots left"; 70% capacity bar (`--deep`).
  - Snack & hospitality — glass, empty radio; "10:00–11:30 AM · 8 spots left"; 35% bar (amber `#9A6A2F`).
  - Closing cleanup — disabled, opacity .55, "FULL", no bar.
- Sticky CTA "Confirm shift · <Craft/Snack> · Mon <day>". → My signups.

### 6. My Signups
- Newsreader 36 "My signups". Upcoming/Past segmented tabs (like Volunteer/Organize). Reminder banner (amber-tinted `rgba(154,106,47,.12)`, border `rgba(154,106,47,.28)`, bell): "REMINDER" + "Bring a refillable water bottle — starts tomorrow, 9:00 AM".
- 2-col card grid, each 22-radius glass with 6px left color spine (`--accent`). Card 1: "CRAFT STATION HELPER" · "Sonshine Cove VBS" · "Mon Jul 22 · 9:00–10:30 AM" · buttons Add to calendar / Details (Add-to-calendar tint `rgba(30,77,58,.12)`, text `--deep`). Card 2: "SPONSOR · $75" · "Beach Cleanup Morning" · "Sat Jul 20 · 8:00 AM" · "Receipt emailed".

### 7. Create Event (manual, Organize)
- "ORGANIZE" eyebrow (`--deep`) + Newsreader 36 "Create an event". 2-col grid (`1.4fr 1fr`, gap 30). Left = form: Event name input ("Sonshine Cove VBS"); Type chips (Fundraiser selected w/ `rgba(30,77,58,.12)` fill + `1.5px var(--deep)` border / Volunteer / Both); Date + Goal inputs ("Jul 22–26", "$8,000"); Location input; **Collect donations via** — 3 chips **Stripe / Zelle / Off** (selected `--accent`; default Stripe); "Make it public" toggle (default ON); "+ Add shifts & roles" dashed row ("3 added"); **Publish event** CTA (→ Share).
- Right = sticky **live preview** card mirroring the fundraiser card (progress at 2%, "$0 of $8,000 goal").
- Inputs: radius 14, glass fill, `--glassbd` border, `color:var(--text)`, `outline:none`, 14–15px.

### 8. Profile
- Centered. 96px `--accent` avatar "M" (glow). Newsreader 30 "Maya Ellison" + "Volunteer · Bayshore" pill. Stats row (3 glass tiles, radius 20, Newsreader 32): 42 Hours / 8 Events / $640 Raised. "CONNECTED" section: Instagram (Connected), Facebook (Connected), WhatsApp (Connect, `--deep`). Each row: brand icon + name + status.

### 9. AI Create (fullscreen — replaces the shell)
- Rendered instead of sidebar+shell when `view==='ai'`. Full-height column on `--bg`.
- **Header**: 36px `linear-gradient(140deg,#1E4D3A,#2E6A50)` sparkle logo + "Signup Genie / AI event builder" + close (×) button (→ Home).
- **Empty state** (before first prompt): floating 78px sparkle orb (radius 24, `linear-gradient(140deg,#1E4D3A,#2E6A50)`, animates `translateY` ±16px over 8s), Newsreader 40 "What are we organizing?", subtitle "Describe your event in a sentence — date, time, place. Genie fills in the rest and asks only what it needs."
- **Composer** (empty state only): pill container (radius 20, glass) with auto-grow `<textarea>` (placeholder = the Coco Beach example) + 44px `--accent` send button (paper-plane). Enter submits (Shift+Enter = newline). Below: 3 example-prompt chips that submit immediately:
  - "🏖️ Beach cleanup" → `Create a volunteer event on July 22, 2026, 4pm–9pm, at location: Coco Beach`
  - "🍲 Food drive fundraiser" → `Food drive fundraiser on Nov 8 2026, 10am-2pm at the Community Center`
  - "🏃 Charity 5K" → `Charity 5k run on Oct 12 2026, 7am-11am at Willow Park, need 30 volunteers`
- **Conversation** (max-width 720, centered, `id=sg-aichat`, auto-scrolls to bottom on each turn):
  - Message bubbles (`sg-msg` pop-in .3s): AI = left, 30px sparkle avatar + glass bubble (`--text`, `--glassbd` border); User = right, no avatar, `--accent` bubble / `--accentText`. Radius 18/20, max-width ~82%.
  - Question steps rendered below the transcript with chips (offset left 41px to align under AI bubbles):
    1. **roles** (multi-select): Setup crew, Registration, Cleanup, Food & drinks, Photography, First aid, Teardown → **Continue** button.
    2. **count** (single-select, advances on tap): 1–5 / 6–10 / 11–20 / 20+.
    3. **donations** (single): "No, volunteers only" / "Yes — suggested amounts" / "Yes — pick-your-own".
    4. **reminders** (multi): WhatsApp / Messenger / Text (SMS) / Email + lock-note "Each volunteer confirms their own opt-in before we message them." → **Continue**.
    5. **ready**: summary card (type · title · meta · Roles/Volunteers/Donations/Reminders) + **Publish & get shareable link** CTA (→ Share).
  - Selected multi chips use `--accent`/`--accentText`; unselected glass. Continue/CTA use `--accent`.

**Parsing (prototype heuristic — replace with LLM):** from the prompt, extract `type` (Fundraiser if /fundrais|donat|sponsor|raise|gala|drive/ else Volunteer), `date` (month-name + day [+ year]), `time` (a "N[:MM][am/pm] – N[:MM]am/pm" range, normalized e.g. "4:00–9:00 PM"), `location` (after `location:` or `at [the] …`, title-cased). Title = `<Location> Volunteer Day` / `<Location> Fundraiser`, else `<Type> Event`. Missing fields fall back to "TBD" and should be asked.

### 10. Share (event created)
- Rendered in the shell content region after Publish (manual or AI). Centered success block: 66px `linear-gradient(140deg,#1E4D3A,#0F1512)` check circle, "YOUR EVENT IS LIVE" (`#1E4D3A`), Newsreader 38 event title, meta line (date · time · location joined by "  ·  ").
- 2-col grid (`1.3fr 1fr`, gap 22):
  - **Left (glass card)**: "SHAREABLE SIGN-UP LINK" + readonly input (`https://signupgenie.app/e/<slug>`, slug = kebab-cased title) + **Copy** button (`--accent`; copies to clipboard, label → "Copied!" for 1.8s). "SHARE VIA" + 48px circular buttons opening intents in a new tab: WhatsApp `#25D366`, Messenger `#0866FF`, Facebook `#1877F2`, X `#1F2A24`, Email `--deep`. `msg = "Join me at <title>! Sign up here: "`.
  - **Right (glass card)**: "SCAN TO SIGN UP" + 170px white rounded box holding a **QR code** (`id=sg-qr`) encoding the sign-up URL, generated with `qrcode-generator` (`qrcode(0,'M')`, `createSvgTag({cellSize:5,margin:0,scalable:true})`, SVG stretched to 100%). Caption "Print it or drop it on a flyer — volunteers scan to sign up."
- Summary chips row (Roles / Volunteers / Donations / Reminders). Footer: "Preview event page" (→ Event detail) + "Back to dashboard" (→ Home).

### 11. Pricing
- Centered header: "PLANS" eyebrow (`--deep`), Newsreader 42 "Pricing that grows with you", subtitle. **Billing toggle** (segmented pill): Monthly / Annual + "SAVE 20%" pill; active segment `--accent`/`--accentText`.
- 4-col grid (gap 18) of tier cards (radius 24, glass; featured card = `2px solid var(--deep)` border + "MOST POPULAR" badge centered on top edge). Each: name (800/16), tagline (12.5 muted), Newsreader 44 price + sub, feature list (check `--deep` + 13px text), CTA (featured = `--accent` filled; others = outline).

| Tier | Price (monthly / annual) | Tagline | CTA | Features |
|---|---|---|---|---|
| Individual | $0 forever | Volunteers & one-off organizers | Get started | 1 active event · Unlimited volunteer sign-ups · Shareable link + QR · Email reminders |
| **Small business** (featured) | $19 / $15 /mo | Clubs, churches & local nonprofits | Start 14-day trial | 10 active events · AI event builder · QR + social sharing · WhatsApp & SMS reminders · Collect donations (Stripe / Zelle) |
| Large | $49 / $39 /mo | Multi-team organizations | Start 14-day trial | Unlimited events · Team roles & permissions · Custom branding · Insights & analytics · Reduced 1.5% processing fee |
| Enterprise | Custom | Districts, franchises & national orgs | Contact sales | SSO & SCIM · Dedicated success manager · API & webhooks · Custom contract & SLA · Lowest processing fees |

- Footer line: "Card, Apple & Google Pay, bank (ACH) or Zelle · billed securely via Stripe · cancel anytime."
- **"Two ways to get paid"** section — 2 cards (max 840, centered):
  - **Stripe** (`#635BFF` "stripe" badge): "Card, Apple & Google Pay". "Instant checkout on your sign-up page. Funds settle to your bank in ~2 days. 2.9% + 30¢ per gift (drops to 1.5% on Large & Enterprise)." · "Best for online giving".
  - **Zelle** (`#6D1ED4` italic "Zelle" badge): "Bank-to-bank, no fees". "Show your Zelle handle or a QR code and supporters send directly, bank-to-bank, with zero processing fees. Perfect for local, trusted communities." · "No processing fee".

---

## Interactions & Behavior
- **View routing:** sidebar nav + in-content links/buttons swap `view`. AI Create is a fullscreen takeover (hides shell); Share renders inside the shell. Scroll resets to top on navigation. Use a real router in production (`/`, `/events`, `/e/:slug`, `/sponsor`, `/signups`, `/create`, `/pricing`, `/profile`, `/ai`, `/share`).
- **Theme toggle:** swaps the CSS-variable set (Twilight↔Dawn). Persist the choice. Default = Twilight.
- **Sponsor slider:** dragging live-updates the amount, filled track + thumb, impact copy, pay-CTA label — all in real time. Step $5. Signature interaction; keep it smooth.
- **AI chat:** single-select chips advance immediately (push a user bubble + next AI question); multi-select chips accumulate then advance on Continue. Auto-scroll the transcript. Publishing merges parsed event + answers into the event record → Share.
- **Share:** Copy writes the URL to clipboard (label flips to "Copied!" 1.8s). Social buttons open share intents in a new tab. QR regenerates whenever the share URL changes.
- **Payments:** selection is client state in the prototype; wire Stripe Checkout/Elements and Zelle handle/QR in production. Never collect card data outside Stripe.
- **Transitions:** views fade/rise in (`sgRise` .34s); chat bubbles pop (`sgPop` .3s); featured sun glow floats (`sgFloat` 8–9s). Buttons hover `filter:brightness(1.04–1.05)`; cards hover `translateY(-3/-4px)`.
- **Hover/active:** nav items dim on hover; active nav = `--active` color + glass bg.

## State Management
- `theme`: 'twilight' | 'dawn' (**default twilight**)
- `view`: 'home' | 'events' | 'event' | 'sponsor' | 'shift' | 'signups' | 'create' | 'profile' | 'pricing' | 'ai' | 'share'
- `role`: 'volunteer' | 'organize'
- `sponsor`: number (default 75, 10–500 step 5); `fee`: bool (default true)
- `day`: '22'…'26'; `shift`: 'craft' | 'snack'
- `tab`: 'upcoming' | 'past'; `isPublic`: bool
- **AI:** `aiPrompt` string; `chat`: array of `{who:'ai'|'user', text}`; `aiStep`: 'input'|'roles'|'count'|'donations'|'reminders'|'ready'; `aiRoles` []; `aiReminders` []; `aiCount` string; `aiDonations` string; `event`: `{type,date,time,location,title,roles,count,donations,reminders}`
- **Share:** `copied` bool; share URL derived from event title slug
- **Pricing/payments:** `billing`: 'monthly'|'annual'; `collect`: 'stripe'|'zelle'|'off' (Create form); `payMethod`: 'stripe'|'zelle' (Sponsor checkout)
- **Data fetching (production):** events (+ shifts, capacity, progress), user sign-ups, profile stats, connected accounts, plans/subscription, payment/payout connections, and a server-side AI endpoint returning structured event fields + next question.

## Design Tokens
- **Brand (restyled):** Forest green — accent Twilight `#3C7A5E`, Dawn `#1E4D3A`; logo/hero greens `#1E4D3A`, `#2E6A50`, `#274036`, `#17211C`, `#0F1512`; dark-theme mint `#8FC3AA` / `#9DB6A8` (active/deep). Muted gold/amber `#D9BE86`, `#9A6A2F` (sun glow, amber tints). Cream text `#EDEBE3` / ink `#17211C`. Warm ivory bg `#FBFAF7`, `#F3F0E8`; hairline `#E4E0D6`.
  - Common tints: forest `rgba(30,77,58,.10–.14)`; amber `rgba(154,106,47,.12–.28)`.
- **Payments / brand:** Stripe `#635BFF` · Zelle `#6D1ED4` · WhatsApp `#25D366` · Messenger `#0866FF` · Facebook `#1877F2` · X `#1F2A24`.
- **Imagery gradients (both themes):** hero `linear-gradient(150deg,#274036,#17211C 72%)` + muted sun `radial-gradient(circle,#D9BE86,#9A6A2F)` (soft glow `rgba(201,164,94,.45)`). Card thumbnails: two-stop 140deg muted gradients per category (see Discover list).
- **Spacing:** 4, 8, 12, 16, 20, 22, 24, 32; content padding ~40–44px; card padding 20–34.
- **Type scale (px):** sponsor amount 76/Newsreader · price 44 · H1 36–42 · event title 38 · section H2 30–32 · featured 32 · stat 32–34 · card title 20–21 · CTA 14–16/800 (Inter) · body 13.5–15 (Inter) · meta 12.5–13 · eyebrow 11–12/700/.05–.14em · tab 12.5–13.
- **Radius:** **hero / large cards / action card / amount card = 16** (sharpened from 24–28); event/list cards & signup cards 20–22; inputs/tiles/CTA 12–16; pills/toggles/avatars 99/50%.
- **Shadows:** see `--shadow` per theme; CTA/logo glow `0 14px 30px -10px rgba(123,166,138,.7)`; large cards use `--shadow`.

## Assets
- **No bitmaps.** All "photos" are CSS gradients (muted green hero with a soft-gold sun; per-category desaturated card thumbnails). Swap for real event photography in production; keep a scrim behind overlaid text.
- **Icons:** inline stroke SVGs, Lucide/Feather style (1.8–2.4 stroke, round caps). Use a stroke icon library — home, calendar, ticket, user, price-tag, search, bell, chevrons, heart, map-pin, clock, check, plus, x, sparkles, paper-plane, lock. Brand marks (WhatsApp, Messenger, Facebook, X, Stripe, Zelle) are recreated inline; use official brand assets/SDK buttons in production and follow each brand's usage guidelines.
- **QR:** `qrcode-generator` (npm). **Fonts:** Inter + Newsreader (+ Source Serif 4), all Google Fonts.

## Files
- `Signup Genie Web.dc.html` — the full interactive prototype (all 11 views, both themes, AI Create flow, Share + QR, Pricing, Stripe/Zelle selectors, working sponsor slider). Open in a browser to read exact inline styles and logic.
- `support.js` — prototype runtime only; **do not port**.
- `screens/` — reference renders (see below).

> Tip: open the HTML and use dev tools to read exact computed values for anything unclear. The two color themes are the same layouts with different CSS-variable values.

## Screenshots
Reference renders are in `screens/` (~1440-wide desktop). Screens 01–12 are **Twilight (dark, the default)**; 13–14 show the **Dawn (light)** theme.

| File | Screen |
|---|---|
| `01-home-twilight.png` | Home / Discover (Twilight, default) |
| `02-discover-events.png` | Discover events grid |
| `03-event-detail.png` | Event detail + sticky action card |
| `04-sponsor-slider.png` | Sponsor slider (signature interaction) |
| `05-pick-shift.png` | Pick a shift |
| `06-my-signups.png` | My signups |
| `07-create-event.png` | Create event — form + live preview |
| `08-share-qr.png` | Share screen — link, social buttons, QR |
| `09-pricing.png` | Pricing — 4 tiers + billing toggle |
| `10-profile.png` | Profile |
| `11-ai-create-empty.png` | AI Create — empty prompt state |
| `12-ai-create-conversation.png` | AI Create — conversation with chip questions |
| `13-home-dawn-light.png` | Home / Discover (Dawn / light theme) |
| `14-pricing-dawn-light.png` | Pricing (Dawn / light theme) |
