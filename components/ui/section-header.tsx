import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  id?: string;
};

export function Highlight({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return <span className={muted ? "text-body/55" : "text-primary"}>{children}</span>;
}

export function SectionHeader({ eyebrow, title, description, className, id }: SectionHeaderProps) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</p> : null}
      <h2 id={id} className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
