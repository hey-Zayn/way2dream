import type { VisaType } from "@/features/landing/types";

export type ServiceDetail = {
  id: string;
  slug: string;
  step: string;
  icon: "assessment" | "application" | "documents" | "interview" | "visit" | "business" | "family";
  title: string;
  tagline: string;
  description: string;
  overview: string;
  heroImage: string;
  deliverables: string[];
  whoItIsFor: string[];
  process: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "profile-document-assessment",
    slug: "profile-document-assessment",
    step: "01",
    icon: "assessment",
    title: "Profile & Document Assessment",
    tagline: "Know where you stand before you apply",
    description:
      "We evaluate your travel history, financial standing, ties to home, and existing documents to identify gaps and set clear priorities.",
    overview:
      "A strong visa application starts before any form is filled. We review your complete profile—employment or business stability, bank statements, travel history, and family or asset ties—so you know what works in your favor and what needs strengthening first.",
    heroImage: "/images/Visa.webp",
    deliverables: [
      "Detailed profile and eligibility review",
      "Gap identification across finances and ties",
      "Tailored document checklist for your route",
      "Honest recommendation on readiness and timing",
    ],
    whoItIsFor: [
      "First-time applicants unsure which documents matter most",
      "Applicants planning a Visit, Business, or Family visa",
      "Travelers who want an honest readiness check before booking",
    ],
    process: [
      {
        title: "Share your profile",
        text: "Tell us your destination, travel purpose (Visit, Business, or Family), and current background.",
      },
      {
        title: "Document & gap review",
        text: "We examine your financial records, employment or business proof, and home-country ties.",
      },
      {
        title: "Clear action plan",
        text: "You receive a prioritized checklist and practical next steps before moving to submission.",
      },
    ],
    faqs: [
      {
        question: "What do I need to share for a Profile & Document Assessment?",
        answer:
          "Your target country, visa purpose (Visit, Business, or Family), travel history, employment or business details, and an overview of your financial records.",
      },
      {
        question: "Will you tell me honestly if my profile needs more preparation?",
        answer:
          "Yes. We never guarantee outcomes or push premature applications—we point out gaps early so you can address them properly.",
      },
      {
        question: "Can I upgrade to full file and appointment handling afterward?",
        answer:
          "Yes. Many clients start with an assessment and then proceed with Supporting File Preparation and Application & Appointment Handling.",
      },
    ],
  },
  {
    id: "application-appointment-handling",
    slug: "application-appointment-handling",
    step: "02",
    icon: "application",
    title: "Application & Appointment Handling",
    tagline: "Accurate forms and timely scheduling",
    description:
      "We handle visa application forms, portal submissions, and embassy or VAC appointment scheduling so every detail stays consistent.",
    overview:
      "Small errors or inconsistencies on embassy portals can delay or weaken an otherwise solid file. We manage your application forms, cross-check every date and figure against your supporting documents, and coordinate your biometrics or embassy appointment slot.",
    heroImage: "/images/Visas.webp",
    deliverables: [
      "Complete visa form preparation and verification",
      "Consistent alignment with your supporting records",
      "Embassy or visa center appointment booking",
      "Clear submission timeline and status guidance",
    ],
    whoItIsFor: [
      "Applicants who want error-free portal form completion",
      "Busy professionals and families needing coordinated scheduling",
      "Travelers applying for Visit, Business, or Family visas",
    ],
    process: [
      {
        title: "Information gathering",
        text: "We collect your verified personal, travel, and sponsor/host details in a structured intake.",
      },
      {
        title: "Form drafting & audit",
        text: "Every portal entry is cross-checked against your passport, bank records, and itinerary.",
      },
      {
        title: "Appointment scheduling",
        text: "We book your visa application center or embassy slot and share your submission pack.",
      },
    ],
    faqs: [
      {
        question: "Do you handle both the online form and the VAC/embassy appointment?",
        answer:
          "Yes. We prepare the application form, verify all entries against your documents, and schedule your available appointment slot.",
      },
      {
        question: "How do you prevent mismatches between my form and documents?",
        answer:
          "We cross-check dates, employment figures, travel history, and host details line by line before finalizing the portal submission.",
      },
      {
        question: "Can I review the form before it is submitted?",
        answer:
          "Yes. You review and confirm all key details before final submission and appointment booking.",
      },
    ],
  },
  {
    id: "supporting-file-preparation",
    slug: "supporting-file-preparation",
    step: "03",
    icon: "documents",
    title: "Supporting File Preparation",
    tagline: "Structured, embassy-ready paperwork",
    description:
      "We organize your supporting file—including cover letters, travel itineraries, sponsorship letters, and financial summaries—into a coherent narrative.",
    overview:
      "Visa officers review files quickly. A well-structured supporting file makes your travel purpose, funding, and return ties immediately clear. We draft tailored cover letters, align your itinerary and accommodation, and organize every supporting record in logical order.",
    heroImage: "/images/hero.webp",
    deliverables: [
      "Custom cover letter and travel purpose statement",
      "Day-by-day itinerary and accommodation alignment",
      "Financial, employment, or business record structuring",
      "Final pre-submission file audit",
    ],
    whoItIsFor: [
      "Visit, Business, and Family visa applicants needing a cohesive file",
      "Applicants with complex income sources or business ownership",
      "Travelers who want a professionally structured cover letter and pack",
    ],
    process: [
      {
        title: "Document collection",
        text: "You gather your core identity, financial, and host/employer records using our checklist.",
      },
      {
        title: "Narrative & letter drafting",
        text: "We prepare a clear cover letter, itinerary, and financial summary tailored to your route.",
      },
      {
        title: "Final file assembly",
        text: "Everything is ordered, labeled, and audited so your submission pack is easy to review.",
      },
    ],
    faqs: [
      {
        question: "Do you write a custom cover letter for my application?",
        answer:
          "Yes. Every cover letter is written around your specific travel purpose, funding, and ties to home—never a generic copy-paste template.",
      },
      {
        question: "What if I am self-employed or own a business?",
        answer:
          "We help structure your business registration, tax returns, and bank statements so your income and business ties are easy to verify.",
      },
      {
        question: "Does this cover Family and Business invitations too?",
        answer:
          "Yes. We verify host/sponsor invitation letters, relationship proof, and business meeting documentation.",
      },
    ],
  },
  {
    id: "interview-preparations",
    slug: "interview-preparations",
    step: "04",
    icon: "interview",
    title: "Interview Preparations",
    tagline: "Clear, confident embassy answers",
    description:
      "For routes requiring an in-person or biometric interview, we run focused 1-on-1 mock sessions so you can explain your plans naturally.",
    overview:
      "When an embassy interview is part of your visa process, clarity and consistency matter just as much as your paperwork. Our 1-on-1 mock sessions help you answer questions about your travel purpose, funding, and return ties calmly and accurately.",
    heroImage: "/images/contact-hero.webp",
    deliverables: [
      "Route-specific embassy question bank",
      "1-on-1 mock interview practice and feedback",
      "Clarity on travel purpose, funding, and return ties",
      "Practical day-of-interview dos and don’ts",
    ],
    whoItIsFor: [
      "Applicants with an upcoming US or embassy visa interview",
      "Business and Family travelers who want to explain complex plans clearly",
      "First-time interviewees who want realistic mock practice",
    ],
    process: [
      {
        title: "File & DS/form review",
        text: "We review your submitted application so your spoken answers match every written detail.",
      },
      {
        title: "1-on-1 mock interview",
        text: "You practice realistic embassy questions with direct, constructive feedback.",
      },
      {
        title: "Refinement & readiness",
        text: "We polish unclear answers and walk through what to bring and expect on interview day.",
      },
    ],
    faqs: [
      {
        question: "Do you give scripted answers to memorize?",
        answer:
          "No. Memorized scripts sound unnatural. We help you structure honest, concise answers based on your actual profile and documents.",
      },
      {
        question: "How many mock sessions are included?",
        answer:
          "Depending on your plan and timeline, we run focused 1-on-1 practice sessions until you feel comfortable with key questions.",
      },
      {
        question: "Can Interview Preparations be booked on its own?",
        answer:
          "Yes. Even if you already submitted your application, you can book Interview Preparations before your embassy date.",
      },
    ],
  },
  {
    id: "visit-visa",
    slug: "visit-visa",
    step: "05",
    icon: "visit",
    title: "Visit Visa",
    tagline: "Tourism & short personal travel",
    description:
      "Structured preparation for tourism, holidays, and short personal trips with clear itineraries and strong home-country ties.",
    overview:
      "A successful Visit Visa file shows a genuine travel purpose, realistic funding, and clear reasons to return home. We help you structure your itinerary, bank statements, employment or business proof, and cover letter into one persuasive submission.",
    heroImage: "/images/TW.webp",
    deliverables: [
      "Realistic day-by-day travel itinerary & hotel alignment",
      "Personal bank statement & income framing",
      "Employment leave or business ownership verification",
      "Tailored Visit Visa cover letter and form handling",
    ],
    whoItIsFor: [
      "Tourists and families planning short international holidays",
      "First-time travelers building a clean travel history",
      "Applicants who want their financial ties presented clearly",
    ],
    process: [
      {
        title: "Profile & travel review",
        text: "We evaluate your destination, travel dates, budget, and employment or business profile.",
      },
      {
        title: "Itinerary & financial pack",
        text: "We organize hotel bookings, cover letter, bank statements, and home-ties proof.",
      },
      {
        title: "Form & appointment submission",
        text: "We complete your Visit Visa application and book your biometrics or embassy slot.",
      },
    ],
    faqs: [
      {
        question: "Do I need confirmed flight tickets before applying for a Visit Visa?",
        answer:
          "Most embassies recommend flight reservations or planned itineraries rather than non-refundable paid tickets. We guide you on what your target country expects.",
      },
      {
        question: "How much bank balance is required for a Visit Visa?",
        answer:
          "There is no single fixed amount—it depends on your destination, trip duration, and whether your income pattern matches your savings.",
      },
      {
        question: "Can I apply for a Visit Visa if I am self-employed?",
        answer:
          "Yes. We help organize your business registration, tax returns, and active business bank statements to prove steady income.",
      },
    ],
  },
  {
    id: "business-visa",
    slug: "business-visa",
    step: "06",
    icon: "business",
    title: "Business Visa",
    tagline: "Conferences, meetings & trade travel",
    description:
      "Focused file preparation for conferences, trade fairs, and client meetings backed by company credentials and host invitations.",
    overview:
      "Business Visa officers look for a clear commercial link between your company and the host organization abroad. We align your invitation letter, company registration, tax history, and meeting schedule so your business purpose is unmistakable.",
    heroImage: "/images/Visa.webp",
    deliverables: [
      "Host company invitation & event registration verification",
      "Company profile, NTN/tax returns, and chamber records",
      "Business cover letter explaining trip purpose & funding",
      "Portal form handling, appointment booking, and interview prep",
    ],
    whoItIsFor: [
      "Business owners and directors attending trade fairs or B2B meetings",
      "Corporate executives traveling for conferences or partner visits",
      "Companies sponsoring employee business travel abroad",
    ],
    process: [
      {
        title: "Commercial purpose audit",
        text: "We review your host invitation, company role, and financial sponsorship arrangements.",
      },
      {
        title: "Corporate file assembly",
        text: "We structure company registration, tax records, bank statements, and the business cover letter.",
      },
      {
        title: "Submission & interview prep",
        text: "We finalize forms, book your appointment, and prepare you for business-focused questions.",
      },
    ],
    faqs: [
      {
        question: "What should a Business Visa invitation letter include?",
        answer:
          "It should state the host company's details, your full name and passport number, exact meeting or event dates, purpose of visit, and who covers travel expenses.",
      },
      {
        question: "Can my company sponsor my Business Visa trip?",
        answer:
          "Yes. We help prepare the employer sponsorship letter alongside company bank statements and tax records.",
      },
      {
        question: "Do you handle US B1 and Schengen Business Visas?",
        answer:
          "Yes. We support Business Visa preparation for the US, UK, Schengen, UAE, Canada, Australia, Japan, and Malaysia.",
      },
    ],
  },
  {
    id: "family-visa",
    slug: "family-visa",
    step: "07",
    icon: "family",
    title: "Family Visa",
    tagline: "Family visits & reunions abroad",
    description:
      "Clear documentation for visiting relatives or family reunions, aligning sponsor status, relationship proof, and accommodation.",
    overview:
      "Family Visa applications require both sides of the file to match—your own ties at home and your sponsor's legal status, accommodation, and invitation abroad. We organize relationship records, FRC documents, and sponsor evidence cleanly.",
    heroImage: "/images/hero.webp",
    deliverables: [
      "Sponsor invitation letter & legal status verification",
      "Relationship proof & Family Registration Certificate (FRC) check",
      "Accommodation & financial support documentation",
      "Complete application handling and interview preparation",
    ],
    whoItIsFor: [
      "Parents, siblings, or relatives visiting family members abroad",
      "Families traveling together for graduations, weddings, or reunions",
      "Applicants needing clear sponsor-to-applicant financial framing",
    ],
    process: [
      {
        title: "Sponsor & applicant check",
        text: "We review both your home-country profile and your family sponsor's status and invitation.",
      },
      {
        title: "Relationship & support file",
        text: "We align FRC/birth/marriage records, accommodation proof, and funding statements.",
      },
      {
        title: "Application & appointment",
        text: "We complete all forms, schedule your appointment, and brief you on likely questions.",
      },
    ],
    faqs: [
      {
        question: "What documents does my family sponsor need to provide?",
        answer:
          "Typically a signed invitation letter, passport/residence permit copy, proof of address or tenancy, and bank/tax statements if sponsoring expenses.",
      },
      {
        question: "Can a family sponsor cover all my travel expenses?",
        answer:
          "Yes, though embassies still assess your own ties to your home country. We help present both clearly.",
      },
      {
        question: "Can multiple family members apply together?",
        answer:
          "Yes. We coordinate linked applications and group appointments so family files remain consistent.",
      },
    ],
  },
];

export function listServices(): ServiceDetail[] {
  return serviceDetails;
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((service) => service.slug === slug);
}

export type SupportedVisaRoute = {
  visaType: VisaType;
  icon: "visit" | "business" | "family";
  title: string;
  description: string;
  highlights: string[];
};

export const supportedVisaRoutes: SupportedVisaRoute[] = [
  {
    visaType: "Visit Visa",
    icon: "visit",
    title: "Visit Visa",
    description:
      "For tourism, short holidays, and personal trips—built around a realistic itinerary and strong home-country ties.",
    highlights: ["Travel itinerary & hotel alignment", "Bank statement & income framing", "Leave & employment verification"],
  },
  {
    visaType: "Business Visa",
    icon: "business",
    title: "Business Visa",
    description:
      "For conferences, client meetings, and trade visits—connecting company credentials with host invitations clearly.",
    highlights: ["Host invitation & event letters", "Company registration & tax records", "Business travel justification"],
  },
  {
    visaType: "Family Visa",
    icon: "family",
    title: "Family Visa",
    description:
      "For visiting relatives or family reunions—documenting sponsor status, relationship proof, and accommodation cleanly.",
    highlights: ["Sponsor invitation & status proof", "Relationship & family tree records", "Accommodation & financial support"],
  },
];

export const servicesFaq = [
  {
    question: "What happens during Profile & Document Assessment?",
    answer:
      "We review your travel goals, financial history, employment or business profile, and current documents, then give you a clear checklist and honest next steps before you apply.",
  },
  {
    question: "Do you handle Visit, Business, and Family visas?",
    answer:
      "Yes. Our services are focused exclusively on Visit Visas, Business Visas, and Family Visas across major destinations including the UK, US, Canada, Australia, Schengen, UAE, Japan, and Malaysia.",
  },
  {
    question: "Can you book my embassy appointment as well?",
    answer:
      "Yes. Under Application & Appointment Handling, we prepare your application forms and coordinate embassy or visa application center scheduling based on available slots.",
  },
  {
    question: "How does Interview Preparations work?",
    answer:
      "We conduct 1-on-1 mock interview sessions tailored to your destination and visa type, helping you answer questions about your travel purpose, funding, and return plans clearly.",
  },
  {
    question: "Do you guarantee visa approval?",
    answer:
      "No. Final visa decisions belong solely to the relevant embassy or immigration authority. We focus on honest assessment, thorough preparation, and an organized application file.",
  },
];
