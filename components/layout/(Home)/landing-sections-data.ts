export type PricingPlan = {
  id: string;
  name: string;
  audience: string;
  description: string;
  features: string[];
  featured?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "consultation",
    name: planNames.CONSULTATION,
    audience: "For people unsure where to start",
    description: "A focused conversation to understand your profile and next best step.",
    features: ["Profile assessment", "Written preparation priorities", "Clear next-step plan"],
  },
  {
    id: "complete-file",
    name: planNames.COMPLETE_FILE,
    audience: "For standard applicants",
    description: "End-to-end preparation support for a more organized application journey.",
    features: ["Everything in Consultation", "Document checklist and review", "Forms and submission preparation"],
    featured: true,
  },
  {
    id: "premium-recovery",
    name: planNames.PREMIUM,
    audience: "For refused or complex cases",
    description: "Deeper review and strategy for applications that need a more considered approach.",
    features: ["Everything in Complete File", "Refusal analysis", "Reapplication strategy and priority support"],
  },
];

export const successStories = [
  { id: "business-travel", tag: "Business visa", title: "A clearer business file", detail: "Profile review helped organize the invitation, supporting documents, and next preparation steps." },
  { id: "family-visit", tag: "Family visa", title: "A better-prepared family file", detail: "A structured document plan made the applicant’s purpose and supporting evidence easier to understand." },
  { id: "visit-prep", tag: "Visit visa", title: "Confident interview preparation", detail: "Mock Q&A and supporting file preparation turned loose paperwork into a clear travel story." },
];

export const reviewPreviews = [
  { id: "clarity", quote: "The process felt easier to follow once the priorities were clear.", label: "Illustrative review format", role: "Applicant feedback — identity withheld" },
  { id: "organized", quote: "I knew what to prepare next and why each document mattered.", label: "Illustrative review format", role: "Applicant feedback — identity withheld" },
  { id: "honest", quote: "The advice was practical and honest about what still needed work.", label: "Illustrative review format", role: "Applicant feedback — identity withheld" },
];

/* ───────────────────────────── Testimonials (marquee) ───────────────────────────── */

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  /** Short context line, e.g. "Student visa · United Kingdom" */
  role: string;
  /** Path to the client's photo. Temporary placeholder for now. */
  avatar: string;
  /** 1–5 */
  rating?: number;
};

/**
 * ⚠️ PLACEHOLDER CONTENT — replace with real, approved client reviews
 * (real names, real quotes, real photos) before publishing.
 * Swap `avatar` for each client's own image, e.g. "/images/clients/ayesha.webp".
 */
const AVATAR = "/images/a.png";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "The process felt easier to follow once the priorities were clear. I always knew what to prepare next.",
    name: "Client Name",
    role: "Visit visa · United Kingdom",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t2",
    quote: "I knew what to prepare next and why each document mattered. No confusion, no guesswork.",
    name: "Client Name",
    role: "Family visa · Canada",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t3",
    quote: "The advice was practical and honest about what still needed work before I applied.",
    name: "Client Name",
    role: "Business visa · Germany",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t4",
    quote: "My file was organised properly for the first time. The checklist alone saved me a lot of stress.",
    name: "Client Name",
    role: "Visit visa · Schengen",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t5",
    quote: "After my refusal, they walked me through exactly what to fix. I felt prepared for the next attempt.",
    name: "Client Name",
    role: "Visit visa · Australia",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t6",
    quote: "Clear communication at every step. Questions got answered quickly and without any pressure.",
    name: "Client Name",
    role: "Business visa · United Arab Emirates",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t7",
    quote: "They were upfront that nothing is guaranteed, and that honesty made me trust the process more.",
    name: "Client Name",
    role: "Family visa · Canada",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t8",
    quote: "Interview preparation made a real difference. I walked in knowing how to explain my plans.",
    name: "Client Name",
    role: "Visit visa · United States",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t9",
    quote: "Booking, documents and forms were all handled in one place. It was simple to keep track of.",
    name: "Client Name",
    role: "Family visa · United Kingdom",
    avatar: AVATAR,
    rating: 5,
  },
  {
    id: "t10",
    quote: "A calm, structured approach to something that usually feels overwhelming. Highly recommended.",
    name: "Client Name",
    role: "Visit visa · Japan",
    avatar: AVATAR,
    rating: 5,
  },
];

export type VideoTestimonial = {
  id: string;
  src: string;
  poster: string;
  title: string;
  description: string;
};

export const videoTestimonials: VideoTestimonial[] = [
  {
    id: "demo-video-flower",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    poster: "/images/hero.webp",
    title: "Video review card demo one",
    description: "Demo content showing how an approved client recording will appear here.",
  },
  {
    id: "demo-video-bunny",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    poster: "/images/hero.webp",
    title: "Video review card demo two",
    description: "Demo content showing a second video card in the testimonial loop.",
  },
  {
    id: "demo-video-sintel",
    src: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    poster: "/images/hero.webp",
    title: "Video review card demo three",
    description: "Demo content showing a third video card in the testimonial loop.",
  },
];

export const guidePreviews = [
  { id: "profile", category: "Preparation", title: "How to read your visa profile before applying" },
  { id: "documents", category: "Documents", title: "A calmer way to organize your supporting documents" },
  { id: "refusal", category: "Refusal recovery", title: "What to review after a visa refusal" },
];

export const faqItems = [
  { id: "when-start", question: "When should I start preparing?", answer: "Start when you know your purpose and approximate timeline. Early preparation gives you time to understand gaps and organize supporting documents." },
  { id: "approval", question: "Can you guarantee visa approval?", answer: "No. A decision is made by the relevant authority. We focus on honest assessment, clear preparation, and a well-organized application." },
  { id: "documents", question: "What documents do I need?", answer: "Requirements depend on your destination, visa type, purpose, and profile. We create a tailored checklist after understanding your situation." },
  { id: "refused", question: "Can you help after a refusal?", answer: "Yes. We can review the refusal, identify unanswered concerns, and help you plan what needs to improve before considering another application." },
  { id: "appointment", question: "What happens in the first appointment?", answer: "We discuss your purpose and circumstances, review the main preparation priorities, and agree on a practical next step." },
  { id: "pricing", question: "Do you publish fixed prices?", answer: "We use quotation-first plans because the right level of support depends on the destination, visa type, and complexity of your case." },
];
import { planNames } from "@/config/booking";

