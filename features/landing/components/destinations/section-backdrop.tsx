import type { SectionBackdropProps } from "@/features/landing/types";

const dotPattern =
  "bg-[radial-gradient(circle_at_1px_1px,color-mix(in_srgb,var(--color-primary)_10%,transparent)_1px,transparent_0)] [background-size:1rem_1rem]";

const glow = "pointer-events-none absolute rounded-full bg-primary/10 blur-3xl";

/** Purely decorative — each track gets a slightly different backdrop. */
export function SectionBackdrop({ variant }: SectionBackdropProps) {
  if (variant === "business") {
    return (
      <>
        <span aria-hidden="true" className={`${glow} inset-y-0 start-0 size-80 -translate-x-1/3`} />
        <span aria-hidden="true" className={`${glow} -bottom-20 end-0 size-72 translate-x-1/4`} />
      </>
    );
  }

  const isVisit = variant === "visit";
  const position = isVisit ? "inset-x-0 top-0 h-56" : "inset-x-0 bottom-0 h-56";
  const mask = isVisit
    ? "[mask-image:linear-gradient(to_bottom,black,transparent)]"
    : "[mask-image:linear-gradient(to_top,black,transparent)]";

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute ${position} ${dotPattern} ${mask}`}
      />
      <span
        aria-hidden="true"
        className={`${glow} size-72 ${isVisit ? "-top-24 end-0 translate-x-1/4" : "-bottom-24 start-0 -translate-x-1/4"
          }`}
      />
    </>
  );
}