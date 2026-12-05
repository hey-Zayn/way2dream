"use client";

import { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";

export function useScrollProgress(api: CarouselApi) {
  const [progress, setProgress] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(false);
  useEffect(() => {
    if (!api) return;
    const update = () => {
      setProgress(api.scrollProgress());
      setHasOverflow(api.scrollSnapList().length > 1);
    };
    update();
    api.on("scroll", update);
    api.on("reInit", update);
    return () => {
      api.off("scroll", update);
      api.off("reInit", update);
    };
  }, [api]);
  return { progress, hasOverflow };
}
