import { Reveal } from "@/components/reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-14">
      <Reveal>
        <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h1 className="font-display text-4xl sm:text-5xl text-foreground">{title}</h1>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="text-muted mt-3 max-w-xl">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
