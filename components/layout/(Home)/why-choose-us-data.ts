export type WhyChooseIconName =
  | "profile"
  | "clarity"
  | "documents"
  | "communication"
  | "planning"
  | "support";

export type WhyChoosePoint = {
  id: string;
  icon: WhyChooseIconName;
  title: string;
  description: string;
};

export const whyChoosePoints: WhyChoosePoint[] = [
  {
    id: "profile-first",
    icon: "profile",
    title: "Profile-first guidance",
    description: "We start with your purpose, circumstances, and readiness before recommending a path.",
  },
  {
    id: "clear-communication",
    icon: "clarity",
    title: "Clear communication",
    description: "Understand what matters, what is missing, and what to do next in plain language.",
  },
  {
    id: "organized-files",
    icon: "documents",
    title: "Organized files",
    description: "Turn scattered paperwork into a structured application that is easier to review.",
  },
  {
    id: "practical-support",
    icon: "communication",
    title: "Practical support",
    description: "Get focused help with forms, statements, appointments, and preparation details.",
  },
  {
    id: "honest-planning",
    icon: "planning",
    title: "Honest planning",
    description: "Receive thoughtful next steps, including when more preparation is the better choice.",
  },
  {
    id: "after-review",
    icon: "support",
    title: "Support after review",
    description: "Leave each conversation with a clearer plan you can act on with confidence.",
  },
];
