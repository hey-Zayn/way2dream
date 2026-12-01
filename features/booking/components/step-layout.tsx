"use client";

import type { ReactNode } from "react";
import { StepHeading } from "@/features/booking/components/step-heading";
import type { BookingStep } from "@/features/booking/types";

export function StepLayout({
  step,
  title,
  description,
  children,
}: {
  step: BookingStep;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-y-8">
      <StepHeading step={step} title={title} description={description} />
      {children}
    </div>
  );
}
