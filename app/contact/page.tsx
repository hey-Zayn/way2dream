import type { Metadata } from "next";
import { JsonLd, JsonLdGroup } from "@/components/seo/json-ld";
import { ContactHero } from "@/features/contact/components/contact-hero";
import { ContactFaqSection, ContactMainSection } from "@/features/contact/components/contact-sections";
import { contactFaq } from "@/features/contact/data/contact-faq";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Way2Dream | Visa guidance",
  description: "Have a visa question? Contact Way2Dream for practical, profile-first guidance for your next journey.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Way2Dream | Visa guidance",
    description: "Talk with Way2Dream about your visa plans and next steps.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Way2Dream",
    description: "Talk with Way2Dream about your visa plans and next steps.",
  },
};

export default function ContactPage() {
  const organization = {
    "@type": "Organization",
    name: siteConfig.name,
    telephone: siteConfig.phone,
    email: siteConfig.email,
  };
  return (
    <main>
      <JsonLdGroup>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Way2Dream",
            url: "/contact",
            mainEntity: organization,
          }}
        />
        <JsonLd data={{ "@context": "https://schema.org", ...organization }} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: contactFaq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }}
        />
      </JsonLdGroup>
      <ContactHero />
      <ContactMainSection />
      <ContactFaqSection />

    </main>
  );
}
