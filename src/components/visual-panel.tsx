import Image from "next/image";
import type { LucideIcon } from "lucide-react";

/**
 * A photo panel with a small icon/label badge overlay, used anywhere a page
 * wants an image (see public/images/CREDITS.md for photo sources). Falls
 * back to a decorative gradient-mesh placeholder when no `src` is given.
 */
export function VisualPanel({
  src,
  icon: Icon,
  label,
  className = "",
  priority = false,
}: {
  src?: string;
  icon: LucideIcon;
  label?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line bg-surface aspect-[4/5] ${className}`}
    >
      {src ? (
        <>
          <Image
            src={src}
            alt={label ?? ""}
            fill
            priority={priority}
            sizes="(min-width: 768px) 40vw, 90vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10" />
          {label && (
            <span className="absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-sm px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase text-white">
              <Icon size={13} />
              {label}
            </span>
          )}
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-dot-grid opacity-40" />
          <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-accent/20 blur-[70px]" />
          <div className="absolute -right-10 -bottom-10 h-56 w-56 rounded-full bg-accent-strong/20 blur-[70px]" />
          <div className="relative h-full w-full flex flex-col items-center justify-center gap-4">
            <div className="h-16 w-16 rounded-full border border-line-strong flex items-center justify-center text-accent">
              <Icon size={28} strokeWidth={1.5} />
            </div>
            {label && (
              <span className="text-xs tracking-[0.2em] uppercase text-muted">{label}</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
