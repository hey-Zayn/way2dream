import { JsonLd, JsonLdGroup } from "@/components/seo/json-ld";
import type { DestinationStructuredDataProps } from "../../types";

export function DestinationStructuredData({ destination, canonical }: DestinationStructuredDataProps) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Visa destinations", item: "/visas" },
      { "@type": "ListItem", position: 2, name: destination.name, item: canonical },
    ],
  };
  const faq = destination.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: destination.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;
  return (
    <JsonLdGroup>
      <JsonLd data={breadcrumb} />
      {faq && <JsonLd data={faq} />}
    </JsonLdGroup>
  );
}
