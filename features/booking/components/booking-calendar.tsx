"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import { LoaderCircle } from "lucide-react";

const Calendar = dynamic(() => import("@/components/ui/calendar").then((module) => module.Calendar), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-72 items-center justify-center rounded-card bg-surface-soft">
      <LoaderCircle className="size-5 animate-spin text-primary" aria-label="Loading calendar" />
    </div>
  ),
});

export function BookingCalendar(props: ComponentProps<typeof Calendar>) {
  return <Calendar {...props} />;
}
