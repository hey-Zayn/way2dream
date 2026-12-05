import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  id?: string;
  align?: "start" | "center";
};

export function Highlight({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return <span className={muted ? "text-body/55" : "text-primary"}>{children}</span>;
}

export function SectionHeader({ eyebrow, title, description, className, id, align = "center" }: SectionHeaderProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-start", className)}>
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</p> : null}
      <h2 id={id} className="mt-4 font-heading text-h2 font-semibold tracking-tight text-heading">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
