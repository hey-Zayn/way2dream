import type { Metadata } from "next";
import { Hero } from "@/components/layout/(Home)/Hero";
import { TrustedBy } from "@/components/layout/(Home)/TrustedBy";
import { AboutSection } from "@/components/layout/(Home)/AboutSection";
import { ServicesSection } from "@/components/layout/(Home)/ServicesSection";
import { WhyChooseUsSection } from "@/components/layout/(Home)/WhyChooseUsSection";
import { HowItWorksSection } from "@/components/layout/(Home)/HowItWorksSection";
import { StatsBar } from "@/components/layout/(Home)/StatsBar";
import { VisaCategories } from "@/components/layout/(Home)/VisaCategories";
import { PricingSection } from "@/components/layout/(Home)/PricingSection";
import { TestimonialsSection } from "@/components/layout/(Home)/ProofSections";
import { CountriesSection, VisaTrackSections } from "@/features/landing";
import { PromoPopup } from "@/features/promo";

export const metadata: Metadata = {
  title: "Way2Dream | Clearer visa guidance",
  description:
    "Profile-first visa guidance, application preparation, and refusal recovery support for your next journey.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Way2Dream | Clearer visa guidance",
    description: "Understand your options, prepare your story, and move forward with practical visa guidance.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Way2Dream | Clearer visa guidance",
    description: "Profile-first visa guidance for your next journey.",
  },
};

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <TrustedBy />
        <AboutSection />
        <StatsBar />
        <VisaCategories />
        <VisaTrackSections />
        <ServicesSection />
        <CountriesSection />
        <WhyChooseUsSection />
        <HowItWorksSection />
        <PricingSection />
        {/* <SuccessStoriesSection /> */}
        <TestimonialsSection />
        {/* <EligibilitySection />
    <RefusalRecoverySection /> */}
        {/* <GuidesSection />
    <FaqSection />
    <TeamSection />
    <FinalCtaSection /> */}
      </main>
      <PromoPopup />
    </>
  );
}
