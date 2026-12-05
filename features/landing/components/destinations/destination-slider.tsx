"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { DestinationSliderProps } from "@/features/landing/types";
import { DestinationCard } from "./destination-card";

export function DestinationSlider({ destinations, visaType, label }: DestinationSliderProps) {
  return (
    <div className="relative min-w-0">
      <Carousel
        opts={{ align: "start", containScroll: "trimSnaps", loop: false }}
        aria-label={label}
        className="-mx-3 px-3 py-5 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0"
      >
        <CarouselContent className="-ms-4">
          {destinations.map(({ country, name, blurb }) => (
            <CarouselItem key={country.slug} className="basis-[78%] ps-4 sm:basis-[46%] lg:basis-[38%] xl:basis-[32%]">
              <DestinationCard country={country} name={name} blurb={blurb} visaType={visaType} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-2 flex justify-center gap-3 lg:mt-0 lg:block">
          <CarouselPrevious className="static size-11 translate-y-0 rounded-pill border-border bg-card shadow-card hover:bg-primary hover:text-primary-foreground lg:absolute lg:-start-5 lg:top-1/2 lg:-translate-y-1/2" />
          <CarouselNext className="static size-11 translate-y-0 rounded-pill border-border bg-card shadow-card hover:bg-primary hover:text-primary-foreground lg:absolute lg:-end-5 lg:top-1/2 lg:-translate-y-1/2" />
        </div>
      </Carousel>
    </div>
  );
}
