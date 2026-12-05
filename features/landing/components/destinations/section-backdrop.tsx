import type { SectionBackdropProps } from "@/features/landing/types";

const dotPattern =
  "bg-[radial-gradient(circle_at_1px_1px,color-mix(in_srgb,var(--color-primary)_8%,transparent)_1px,transparent_0)] [background-size:1rem_1rem]";

export function SectionBackdrop({ variant }: SectionBackdropProps) {
  if (variant === "work") {
    return (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-0 size-80 -translate-x-1/3 rounded-full bg-primary/10 blur-3xl"
      />
    );
  }
  const position = variant === "study" ? "inset-x-0 top-0 h-56" : "inset-x-0 bottom-0 h-56";
  const mask =
    variant === "study"
      ? "[mask-image:linear-gradient(to_bottom,black,transparent)]"
      : "[mask-image:linear-gradient(to_top,black,transparent)]";
  return <span aria-hidden="true" className={`pointer-events-none absolute ${position} ${dotPattern} ${mask}`} />;
}
