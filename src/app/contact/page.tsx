import Link from "next/link";
import { Clock3, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: `Contact Us — ${siteConfig.storeName}`,
};

export default function ContactPage() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${siteConfig.storeName}, ${siteConfig.address}`
  )}`;
  const telHref = siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}` : null;

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-14">
      <PageHeader
        eyebrow="Contact Us"
        title="We'd Love to Hear From You"
        description="Stop by, call ahead, or just drop in — there's always someone happy to help."
      />

      <div className="grid sm:grid-cols-3 gap-6">
        <Reveal>
          <ContactCard
            icon={MapPin}
            title="Visit Us"
            body={siteConfig.address}
            action={{ label: "Get Directions", href: mapsHref, external: true }}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <ContactCard
            icon={Phone}
            title="Call Us"
            body={siteConfig.phone || "Phone number coming soon"}
            action={telHref ? { label: "Call Now", href: telHref } : undefined}
          />
        </Reveal>
        <Reveal delay={0.16}>
          <ContactCard icon={Clock3} title="Store Hours" body={siteConfig.hours} />
        </Reveal>
      </div>
    </main>
  );
}

function ContactCard({
  icon: Icon,
  title,
  body,
  action,
}: {
  icon: typeof MapPin;
  title: string;
  body: string;
  action?: { label: string; href: string; external?: boolean };
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-8 h-full flex flex-col">
      <div className="h-12 w-12 rounded-full border border-line-strong flex items-center justify-center text-accent mb-5">
        <Icon size={20} />
      </div>
      <h3 className="font-display text-xl text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed flex-1">{body}</p>
      {action && (
        <Link
          href={action.href}
          target={action.external ? "_blank" : undefined}
          rel={action.external ? "noopener noreferrer" : undefined}
          className="mt-5 text-sm text-accent hover:text-accent-soft transition-colors"
        >
          {action.label} →
        </Link>
      )}
    </div>
  );
}
