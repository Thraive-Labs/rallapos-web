import { Reveal } from "@/components/reveal";

export interface Stat {
  value: string;
  label: string;
}

export function Stats({ items }: { items: Stat[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6">
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="text-center">
          <div className="font-display text-3xl sm:text-4xl text-gradient-accent">
            {s.value}
          </div>
          <div className="mt-2 text-xs tracking-[0.15em] uppercase text-muted">
            {s.label}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
