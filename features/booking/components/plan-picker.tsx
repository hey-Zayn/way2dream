"use client";

import { pricingPlans } from "@/components/layout/(Home)/landing-sections-data";
import { ChoiceCards } from "@/features/booking/components/choice-cards";
import type { FormControlProps } from "@/features/booking/components/form-field";

const planMap = {
  consultation: "CONSULTATION",
  "complete-file": "COMPLETE_FILE",
  "premium-recovery": "PREMIUM",
} as const;

export function PlanPicker(props: Partial<FormControlProps>) {
  return (
    <ChoiceCards
      name="planId"
      {...props}
      options={pricingPlans.map((plan) => ({
        value: planMap[plan.id as keyof typeof planMap],
        label: plan.name,
        description: plan.description,
      }))}
    />
  );
}
