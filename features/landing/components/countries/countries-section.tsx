import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Highlight, SectionHeader } from "@/components/ui/section-header";
import { CountriesInteractive } from "./countries-interactive";

export function CountriesSection() {
  return (
    <Section id="countries" aria-labelledby="countries-heading" className="relative overflow-hidden">
      <SectionHeader
        id="countries-heading"
        title={
          <>
            Wherever you&rsquo;re headed, <Highlight muted>we&rsquo;re here to help.</Highlight>
          </>
        }
        description={
          <>
            From Europe and North America to Asia, the Gulf and Oceania &mdash; choose a destination and see how we can
            guide your application.
          </>
        }
      />
      <CountriesInteractive />
      <div className="mt-12 flex justify-center sm:mt-14">
        <Link
          href="/visas"
          className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-pill bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-cta transition-all hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-base"
        >
          See all countries
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
          />
        </Link>
      </div>
    </Section>
  );
}
