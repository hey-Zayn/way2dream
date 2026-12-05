import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildApplyHref } from "@/features/landing/lib/destination-href";
import type { TrustStripProps } from "@/features/landing/types";

export function TrustStrip({ visaType }: TrustStripProps) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-card border border-border bg-card px-5 py-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-body">
        <span className="font-medium text-heading">Not sure which country fits your profile?</span>
        {["Profile review", "Documents", "Application"].map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5">
            <Check aria-hidden="true" className="size-4 text-primary" />
            {item}
          </span>
        ))}
      </div>
      <Button asChild size="sm">
        <Link href={buildApplyHref({ visaType })}>Book a profile assessment</Link>
      </Button>
    </div>
  );
}
