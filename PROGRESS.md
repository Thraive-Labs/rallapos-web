# Progress

**Last updated:** 2026-07-06

## Current State

This repo is a companion to `../RallaPos` (the Flutter POS app) — a read-only product catalog and
hosted e-receipt site. Built across a few iterations in one extended session:

**Scaffold & data**
- Next.js 16 (App Router, TypeScript, Tailwind v4), created via `create-next-app`.
- Firebase JS SDK wired client-side only (`src/lib/firebase.ts`) — reads `public_products`,
  `categories`, `public_receipts/{id}` directly from the browser, no backend/Admin SDK. These
  collections and their Firestore rules are owned by the `RallaPos` repo — see its
  `docs/public-website.md` for the data contract this site depends on.

**Pages**
- `/` — home/landing page (see "Home page sections" below).
- `/store` — full catalog: search, category filter, in-stock toggle, sort (featured/price/name).
- `/about` — brand story, stats, three trust pillars.
- `/philosophy` — pull-quote manifesto + four belief pillars.
- `/contact` — address (Google Maps link), click-to-call phone, store hours.
- `/receipt/[id]` — hosted e-receipt page, reads one `public_receipts` doc by id.

**Design system**
- Two full themes, not just a palette tweak: **light** = white/cyan-tinted background with
  metallic cyan accents; **dark** = near-black purple-tinted background with metallic purple
  accents. Toggled via `next-themes` (`src/components/theme-toggle.tsx`), respects system
  preference by default, persists choice, smooth color transition. All colors are CSS custom
  properties in `globals.css` (`--color-background`, `--color-accent`, etc.) so no component
  hardcodes a color per theme.
- Playfair Display (serif, headings) + Inter (body) via `next/font/google`.
- `framer-motion` throughout: scroll-triggered reveal (`src/components/reveal.tsx`), hover
  lift/zoom on product cards, animated nav underline, mobile menu, hero Ken Burns zoom.
- `.btn-metallic` / `.text-gradient-accent` utility classes in `globals.css` for the metallic
  sheen look on primary CTAs and headings.

**Home page sections** (`src/app/page.tsx`)
Hero → Story teaser → Stats row → "Around the Store" gallery (4 photo tiles) → Featured products
(hidden until live Firestore data exists) → Philosophy pull-quote → Testimonials → Values →
Visit-us CTA. Went through two rounds: an initial version with gradient-mesh placeholder panels
(no real images), then a full redesign after feedback that it felt "bland" and "robotic" —
current hero has a real photo background, a continuous slow Ken Burns zoom, a dark scrim so text
stays legible in both themes, and a trust-badge (star rating + customer count) under the CTAs.

**Real imagery**
- 8 photos sourced from Unsplash, each individually downloaded and visually verified before use
  (one candidate — a boutique storefront — was rejected because it had a visible Dior logo in
  frame). Self-hosted in `public/images/` (not hotlinked) — see `public/images/CREDITS.md` for
  the source of each. `VisualPanel` (`src/components/visual-panel.tsx`) renders these with an
  icon+label caption overlay; falls back to a gradient-mesh placeholder if no `src` is given.

**Verification done**
- `npm run lint` / `npm run build` clean at every step.
- Screenshot-tested (Playwright, scripted) across all 5 pages in both light and dark themes.
- Theme toggle click-tested end-to-end (not just emulated OS preference).
- Caught and fixed a real bug this way: a JSX whitespace quirk was swallowing the space after the
  store name in the About page's opening sentence.

## Next Task

Nothing here has been deployed or run against live data yet:

- **No live Firebase project connected.** Copy `.env.local.example` to `.env.local` and fill in
  the Web app config from the Firebase console (same project as `../RallaPos`, same values that
  go in its `dart_define.json`) — until then, `/store` shows "Loading products…" forever and the
  home page's Featured section stays hidden.
- **Placeholder content needs real copy**, all centralized for easy editing:
  - `src/lib/site-config.ts` — tagline, description, address, phone, hours are placeholders
    (store name "Ralla Enterprises" is real).
  - Stats numbers ("10+ years", "500+ products", "1000+ customers") on Home and About are
    illustrative, not real figures.
  - Testimonials (`src/app/page.tsx`) are fabricated example quotes/names — replace with real
    customer feedback or remove the section before this goes live publicly.
  - About/Philosophy page body copy is generic-but-plausible placeholder narrative, written to be
    easy to swap for the real store history.
- **Not deployed**: no GitHub repo created yet, not connected to Vercel, `provider.lk` domain not
  pointed at anything. `git log` shows only the `create-next-app` initial commit — everything
  built this session is still an uncommitted working tree.
- **Real photography**: current images are stock (Unsplash, credited in
  `public/images/CREDITS.md`) chosen to be tasteful and on-theme, not photos of the actual store.
  Swap in real store/product photos whenever available, especially the hero and gallery tiles.
- **SMS link coordination**: once this site is deployed to a real domain, that URL needs to go
  into `RallaPos`'s Settings > SMS Notifications > Receipt Site URL so the order-confirmation
  text's link actually resolves.
- **No automated tests.** Verification this session was manual + screenshot-based; no unit/e2e
  test suite exists.
- **Accessibility**: contrast was checked visually via screenshots, not with an automated audit
  (axe, Lighthouse, etc.) — worth running one before public launch.
- **Mobile/responsive**: spot-checked (one mobile-width screenshot of the home page + nav menu),
  not exhaustively tested across breakpoints or real devices.
- **Store page filtering/sorting** has only been tested against zero/mock data — needs a real
  pass once Firestore is connected to confirm category filters, search, and sort all behave
  correctly against actual product data (including edge cases like products with no category).

## Build History

1. Initial scaffold: catalog page (`/`) + receipt page (`/receipt/[id]`), gold/charcoal luxury
   palette, single fixed dark theme, gradient-mesh placeholder visuals, no photography.
2. Restructured into a proper marketing site: separate `/store` route for the catalog, `/` became
   a real landing page (hero, about teaser, values, visit CTA).
3. Added light/dark theme system (metallic cyan/white + metallic purple/dark), About/Philosophy/
   Contact pages, expanded home page content (stats, gallery, testimonials, philosophy teaser) —
   in response to feedback that the site felt incomplete/robotic without enough content.
4. Sourced and verified real stock photography, rebuilt the hero around a photo background with
   Ken Burns zoom + scrim + trust badge, replaced every gradient-mesh placeholder panel with a
   real photo — in response to feedback that the hero specifically still felt bland/mediocre.
