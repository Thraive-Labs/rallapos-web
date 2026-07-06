# Ralla POS — Store Catalog Site

Companion website to the Ralla POS Flutter app (`../RallaPos`). Read-only:
browses the store's product catalog and displays hosted e-receipt pages
texted to customers after a sale. **No online purchasing, no payment** — see
`../RallaPos/docs/deferred.md` for why (that's a deliberate scope boundary,
not a missing feature).

Pages: `/` (landing), `/store` (catalog with search/filter/sort), `/about`,
`/philosophy`, `/contact`, `/receipt/[id]`. Light and dark themes (metallic
cyan/white and metallic purple/near-black), Playfair Display + Inter,
`framer-motion` animations throughout. See `PROGRESS.md` for the full build
history and what's still left before this is production-ready (it isn't
deployed yet, and several pages have placeholder copy).

## Data source

Reads two Firestore collections directly from the browser (Firebase JS SDK,
no backend/Admin SDK):

- `public_products` / `categories` — the catalog (`/`)
- `public_receipts/{saleId}` — one doc per completed sale (`/receipt/[id]`)

These are written by the Flutter app (`SyncSerializer.publicProduct()` in
`sync_serializers.dart`, `PublicReceiptService` in
`public_receipt_service.dart`) and are deliberately narrower than the
internal `products`/`sales`/`sale_items` collections — no cost price, exact
stock counts, staff ids, or customer PII beyond a first name. See
`../RallaPos/firestore.rules` for the security rules that allow these two
collections (and only these) to be read without authentication, and
`../RallaPos/docs/public-website.md` for the full contract.

## Setup

1. Copy `.env.local.example` to `.env.local` and fill in the same Firebase
   **Web app** config baked into the Flutter app's `dart_define.json` (Project
   Settings > General > Your apps, in the Firebase console).
2. `npm install`
3. `npm run dev` — http://localhost:3000

## Deploy

Point your Vercel project at this repo/folder; no server-side secrets are
needed since all reads happen client-side against Firestore's public rules.
