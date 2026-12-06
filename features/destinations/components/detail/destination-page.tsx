import { DestinationCta } from "./destination-cta";
import { DestinationHero } from "./destination-hero";
import { DestinationStructuredData } from "./destination-structured-data";
import { DocumentsSection } from "./documents-section";
import { FaqSection } from "./faq-section";
import { MdxContent } from "../mdx/mdx-content";
import { ProcessSection } from "./process-section";
import { RelatedDestinations } from "./related-destinations";
import { RequirementsSection } from "./requirements-section";
import { VisaTypeCards } from "./visa-type-cards";
import type { DestinationPageProps } from "../../types";

export function DestinationPage({ destination, related, canonical }: DestinationPageProps) {
  return (
    <>
      <DestinationStructuredData destination={destination} canonical={canonical} />
      <DestinationHero destination={destination} />
      <VisaTypeCards destination={destination} />
      <RequirementsSection destination={destination} />
      <ProcessSection destination={destination} />
      <DocumentsSection destination={destination} />
      {destination.body && (
        <section className="py-16 sm:py-20">
          <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 md:px-8">
            <MdxContent code={destination.body} />
          </div>
        </section>
      )}
      <FaqSection faqs={destination.faqs ?? []} />
      <RelatedDestinations related={related} />
      <DestinationCta destination={destination} />
      <p className="mx-auto block max-w-7xl px-4 py-8 text-center text-xs text-body sm:px-6 md:px-8">
        Rules change; no outcome is guaranteed. Last reviewed:{" "}
        {destination.lastReviewed ? new Date(destination.lastReviewed).toLocaleDateString("en-GB") : "not yet reviewed"}
        .
      </p>
    </>
  );
}
