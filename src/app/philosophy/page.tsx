import { Leaf, ScrollText, ShieldCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: `Our Philosophy — ${siteConfig.storeName}`,
};

const pillars = [
  {
    icon: ShieldCheck,
    title: "Quality Over Quantity",
    body: "We would rather stock one excellent product than five mediocre ones. Every item on our shelves has been chosen, not just ordered.",
  },
  {
    icon: ScrollText,
    title: "Honest Value",
    body: "Fair prices, no bait-and-switch, no fine print. What you see on the shelf is what you pay at the counter.",
  },
  {
    icon: Users,
    title: "Community First",
    body: "We're part of this neighbourhood, not just a business inside it. Supporting local suppliers and customers alike is part of how we operate, not an afterthought.",
  },
  {
    icon: Leaf,
    title: "Built to Last",
    body: "We favour products and practices that hold up over time — for our customers, and for the community we serve long after the sale.",
  },
];

export default function PhilosophyPage() {
  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-14">
      <PageHeader
        eyebrow="Our Philosophy"
        title="What We Believe In"
        description="A few simple principles guide every decision we make — from what we stock to how we treat the people who walk through our door."
      />

      <Reveal>
        <blockquote className="font-display text-2xl sm:text-3xl text-foreground leading-snug border-l-2 border-accent pl-6 mb-24 max-w-3xl">
          &ldquo;We don&rsquo;t measure success by how much we sell &mdash; we
          measure it by how many customers come back.&rdquo;
        </blockquote>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-x-12 gap-y-14">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <div className="flex gap-5">
              <div className="shrink-0 h-12 w-12 rounded-full border border-line-strong flex items-center justify-center text-accent">
                <p.icon size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{p.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
