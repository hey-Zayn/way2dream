import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SectionProps = ComponentProps<"section"> & {
  tone?: "default" | "soft" | "brand";
};

const toneClasses = {
  default: "bg-background text-foreground",
  soft: "bg-surface-soft text-foreground",
  brand: "bg-brand-deep text-primary-foreground",
} as const;

export function Container({ children, className }: Pick<SectionProps, "children" | "className">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8", className)}>{children}</div>;
}

export function Section({ children, className, id, tone = "default" }: SectionProps) {
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-28", toneClasses[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}
