// Store display copy for the landing page. Not read from Firestore (there is
// no public "store info" collection — see docs/public-website.md in the
// RallaPos repo) — edit directly, or wire up NEXT_PUBLIC_ env vars if you'd
// rather configure this per-deploy without a code change.
export const siteConfig = {
  storeName: process.env.NEXT_PUBLIC_STORE_NAME ?? "Ralla Enterprises",
  tagline:
    process.env.NEXT_PUBLIC_STORE_TAGLINE ??
    "Fine fragrance, skincare, and beauty — curated with care.",
  description:
    process.env.NEXT_PUBLIC_STORE_DESCRIPTION ??
    "A trusted destination for fine perfumes, skincare, and cosmetics — thoughtfully sourced, beautifully presented, and served with a personal touch.",
  address: process.env.NEXT_PUBLIC_STORE_ADDRESS ?? "Kandy, Sri Lanka",
  phone: process.env.NEXT_PUBLIC_STORE_PHONE ?? "",
  hours: process.env.NEXT_PUBLIC_STORE_HOURS ?? "Open daily · 9:00 AM – 8:00 PM",
};
