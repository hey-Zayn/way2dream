import Link from "next/link";
import { Button } from "@/components/ui/button";
import { bookingHref } from "../../lib/destination-href";
import type { MdxVisaCtaProps } from "../../types";

export function VisaCta({ country, visaType, children = "Book an assessment" }: MdxVisaCtaProps) {
  return (
    <div className="my-6">
      <Button asChild>
        <Link href={bookingHref(country, visaType)}>{children}</Link>
      </Button>
    </div>
  );
}
