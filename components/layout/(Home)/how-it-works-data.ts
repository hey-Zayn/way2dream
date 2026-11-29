export type HowItWorksStep = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export const howItWorksSteps: HowItWorksStep[] = [
  {
    id: "understand",
    number: "01",
    title: "Understand your profile",
    description: "Share your goals and circumstances so we can identify the right preparation path.",
  },
  {
    id: "prepare",
    number: "02",
    title: "Prepare with purpose",
    description: "Work through the documents, forms, and details that support your application story.",
  },
  {
    id: "review",
    number: "03",
    title: "Review every detail",
    description: "Refine the file with practical feedback before your appointment or submission step.",
  },
  {
    id: "move-forward",
    number: "04",
    title: "Move forward clearly",
    description: "Leave with an organized file and a clear understanding of your next action.",
  },
];
