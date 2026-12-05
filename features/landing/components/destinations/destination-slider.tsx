"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { DestinationSliderProps } from "@/features/landing/types";
import type { CarouselApi } from "@/components/ui/carousel";
import { useScrollProgress } from "@/features/landing/hooks/use-scroll-progress";
import { TrustStrip } from "./trust-strip";

export function DestinationSlider({ slides, heading, description, trackName, visaType }: DestinationSliderProps) {
  const [api, setApi] = useState<CarouselApi>();
  const { progress, hasOverflow } = useScrollProgress(api);
  return (
    <div className="relative min-w-0">
      <Carousel
        opts={{ align: "start", containScroll: "trimSnaps", loop: false }}
        setApi={setApi}
        viewportClassName="overflow-visible"
        aria-label={`${trackName} visa destinations`}
        className="w-full"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {heading}
            <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">{description}</p>
          </div>
          <div className="flex flex-wrap items-center justify-start gap-3 lg:justify-end">
            <CarouselPrevious
              aria-label={`Previous ${trackName.toLowerCase()} destinations`}
              className="static size-11 translate-y-0 rounded-pill border-border bg-card shadow-card hover:bg-primary hover:text-primary-foreground"
            />
            <CarouselNext
              aria-label={`Next ${trackName.toLowerCase()} destinations`}
              className="static size-11 translate-y-0 rounded-pill border-border bg-card shadow-card hover:bg-primary hover:text-primary-foreground"
            />
            <Button asChild variant="outline">
              <Link href="#countries">Explore all countries</Link>
            </Button>
          </div>
        </div>
        <CarouselContent className="-ms-4">
          {slides.map(({ key, content }) => (
            <CarouselItem
              key={key}
              className="basis-[78%] ps-4 sm:basis-[46%] md:basis-[38%] lg:basis-[30%] xl:basis-[26%]"
            >
              {content}
            </CarouselItem>
          ))}
        </CarouselContent>
        {hasOverflow ? (
          <div className="mt-6 h-1 w-full overflow-hidden rounded-pill bg-primary/15" aria-hidden="true">
            <div
              className="h-full origin-start scale-x-0 rounded-pill bg-primary transition-transform motion-reduce:transition-none"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        ) : null}
        <TrustStrip visaType={visaType} />
      </Carousel>
    </div>
  );
}
