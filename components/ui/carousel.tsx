"use client";

import * as React from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type CarouselApi = UseEmblaCarouselType[1];
type CarouselProps = React.ComponentProps<"div"> & {
  opts?: Parameters<typeof useEmblaCarousel>[0];
  setApi?: (api: CarouselApi) => void;
  viewportClassName?: string;
};
const CarouselContext = React.createContext<{
  api: CarouselApi;
  orientation: "horizontal" | "vertical";
  viewportRef: (node: HTMLDivElement | null) => void;
  viewportClassName?: string;
}>({
  api: undefined,
  orientation: "horizontal",
  viewportRef: () => undefined,
});

export function Carousel({ opts, setApi, viewportClassName, className, children, ...props }: CarouselProps) {
  const [viewportRef, api] = useEmblaCarousel(opts);
  React.useEffect(() => {
    if (api) setApi?.(api);
  }, [api, setApi]);
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      api?.scrollPrev();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      api?.scrollNext();
    }
  };
  return (
    <CarouselContext.Provider value={{ api, orientation: "horizontal", viewportRef, viewportClassName }}>
      <div
        role="region"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className={cn(
          "relative outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { viewportRef, viewportClassName } = React.useContext(CarouselContext);
  return (
    <div ref={viewportRef} className={cn("overflow-hidden", viewportClassName)}>
      <div className={cn("flex", className)} {...props} />
    </div>
  );
}
export function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={cn("min-w-0 shrink-0 grow-0 basis-full", className)}
      {...props}
    />
  );
}

function CarouselButton({
  direction,
  className,
  ...props
}: { direction: "previous" | "next" } & React.ComponentProps<typeof Button>) {
  const { api } = React.useContext(CarouselContext);
  const [disabled, setDisabled] = React.useState(true);
  React.useEffect(() => {
    if (!api) return;
    const update = () => setDisabled(direction === "previous" ? !api.canScrollPrev() : !api.canScrollNext());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api, direction]);
  return (
    <Button
      variant="secondary"
      size="icon"
      disabled={disabled}
      className={cn("absolute top-1/2 -translate-y-1/2", direction === "previous" ? "start-4" : "end-4", className)}
      onClick={() => (direction === "previous" ? api?.scrollPrev() : api?.scrollNext())}
      {...props}
    >
      {direction === "previous" ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
      <span className="sr-only">{direction === "previous" ? "Previous slide" : "Next slide"}</span>
    </Button>
  );
}
export function CarouselPrevious(props: Omit<React.ComponentProps<typeof Button>, "children">) {
  return <CarouselButton direction="previous" {...props} />;
}
export function CarouselNext(props: Omit<React.ComponentProps<typeof Button>, "children">) {
  return <CarouselButton direction="next" {...props} />;
}
