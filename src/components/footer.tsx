import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between">
        <div>
          <div className="font-display text-lg text-foreground">{siteConfig.storeName}</div>
          <p className="text-xs text-muted mt-1">{siteConfig.address}</p>
        </div>
        <div className="text-xs text-muted sm:text-right">
          <p>{siteConfig.hours}</p>
          {siteConfig.phone && <p className="mt-1">{siteConfig.phone}</p>}
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 pb-8 text-[11px] text-muted/70">
        For browsing only — visit us or call ahead to purchase.
      </div>
    </footer>
  );
}
