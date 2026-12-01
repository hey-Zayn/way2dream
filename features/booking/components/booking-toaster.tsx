"use client";

import { useEffect } from "react";

export function BookingToaster() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    void import("@/components/ui/sonner").then((module) => {
      cleanup = module.mountToaster();
    });
    return () => cleanup?.();
  }, []);
  return null;
}
