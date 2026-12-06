"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";
import type { DestinationSliderProps } from "@/features/landing/types";

const arrowButton =
  "static size-12 translate-y-0 rounded-pill border-border bg-background shadow-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-35";

export function DestinationSlider({
  slides,
  heading,
  description,
  trackName,
}: DestinationSliderProps) {
  const [, setApi] = useState<CarouselApi>();

  return (
    <div className="relative min-w-0">
      <Carousel
        opts={{ align: "start", containScroll: "trimSnaps", loop: false }}
        setApi={setApi}
        viewportClassName="overflow-visible"
        aria-label={`${trackName} visa destinations`}
        className="w-full"
      >
        {/* Header + controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {heading}
            <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-3 lg:justify-end">
            <CarouselPrevious
              aria-label={`Previous ${trackName.toLowerCase()} destinations`}
              className={arrowButton}
            />
            <CarouselNext
              aria-label={`Next ${trackName.toLowerCase()} destinations`}
              className={arrowButton}
            />
            <Button asChild variant="outline" className="rounded-pill">
              <Link href="/visas">Explore all countries</Link>
            </Button>
          </div>
        </div>

        {/* Cards */}
        <CarouselContent className="-ms-4 mt-8 sm:mt-10">
          {slides.map(({ key, content }) => (
            <CarouselItem
              key={key}
              className="basis-[78%] ps-4 sm:basis-[46%] md:basis-[38%] lg:basis-[30%] xl:basis-[26%]"
            >
              {content}
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Scroll progress */}
        {/* {hasOverflow ? (
          <div
            className="mt-7 h-1.5 w-full overflow-hidden rounded-pill bg-border/70"
            aria-hidden="true"
          >
            <div
              className="h-full origin-left rounded-pill bg-primary transition-transform duration-300 motion-reduce:transition-none rtl:origin-right"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        ) : null} */}

        {/* <TrustStrip visaType={visaType} /> */}
      </Carousel>
    </div>
  );
}
