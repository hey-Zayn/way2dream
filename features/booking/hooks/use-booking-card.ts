"use client";

import { useEffect, useRef } from "react";
import type { SubmitStatus } from "@/features/booking/types";

export function useBookingCard(isDirty: boolean, status: SubmitStatus, currentStep: number) {
  const cardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isDirty || status === "success") return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty, status]);
  useEffect(() => {
    if (currentStep === 1) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cardRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [currentStep]);
  return cardRef;
}
