import { Handshake, Landmark, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Stats } from "@/components/stats";
import { VisualPanel } from "@/components/visual-panel";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: `About Us — ${siteConfig.storeName}`,
};

const stats = [
  { value: "10+", label: "Years in Business" },
  { value: "500+", label: "Products Stocked" },
  { value: "1000+", label: "Happy Customers" },
  { value: "100%", label: "Locally Rooted" },
];

const pillars = [
  {
    icon: Landmark,
    title: "Built on Trust",
    body: "What began as a small neighbourhood store grew because customers kept coming back — and telling others to do the same.",
  },
  {
    icon: Sparkles,
    title: "Chosen with Care",
    body: "We don't stock everything — we stock what's worth stocking. Every product earns its place on our shelves.",
  },
  {
    icon: Handshake,
    title: "A Personal Touch",
    body: "We know many of our customers by name. That's not an accident — it's how we've always done business.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-14">
      <PageHeader
        eyebrow="About Us"
        title={`The Story Behind ${siteConfig.storeName}`}
        description="A name built one customer, one order, and one honest transaction at a time."
      />

      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
        <Reveal>
          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              {siteConfig.storeName}{" "}
              started the way most good stores do &mdash; with a simple idea:
              sell things worth buying, and treat every customer the way
              you&rsquo;d want to be treated yourself.
            </p>
            <p>
              Over the years, that idea hasn&rsquo;t changed, even as the shelves
              have grown. We&rsquo;ve stayed a place where you&rsquo;re greeted by
              name, where questions get honest answers, and where the person who
              sold you something is still around if you ever need to ask about it
              again.
            </p>
            <p>
              Today we&rsquo;re proud to serve a community that&rsquo;s grown
              alongside us &mdash; and we&rsquo;re just as invested in earning your
              visit tomorrow as we were on day one.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <VisualPanel
            src="/images/about-tea.jpg"
            icon={Landmark}
            label={siteConfig.storeName}
          />
        </Reveal>
      </div>

      <Reveal>
        <div className="mb-24">
          <Stats items={stats} />
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-3 gap-10">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1}>
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-line-strong text-accent mb-5">
                <p.icon size={20} />
              </div>
              <h3 className="font-display text-xl text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
