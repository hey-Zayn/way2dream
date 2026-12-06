import Link from "next/link";
import { ArrowRight, Check, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildApplyHref } from "@/features/landing/lib/destination-href";
import type { TrustStripProps } from "@/features/landing/types";

const steps = ["Profile review", "Documents", "Application"] as const;

export function TrustStrip({ visaType }: TrustStripProps) {
  return (
    <div className="relative mt-8 overflow-hidden rounded-card border border-border bg-card p-5 shadow-sm sm:p-6">
      {/* soft corner glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -end-16 -top-16 size-48 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"
          >
            <Compass className="size-6" strokeWidth={1.8} />
          </span>
          <div>
            <p className="font-heading text-lg font-semibold text-heading">
              Not sure which country fits your profile?
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {steps.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-pill bg-surface-soft px-3 py-1.5 text-xs font-medium text-body ring-1 ring-border/60"
                >
                  <Check aria-hidden="true" className="size-3.5 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Button asChild className="w-full shrink-0 lg:w-auto">
          <Link href={buildApplyHref({ visaType })}>
            Book a profile assessment
            <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
          </Link>
        </Button>
      </div>
    </div>
  );
}