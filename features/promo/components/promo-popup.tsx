"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { usePromoPopup } from "../hooks/use-promo-popup";
import { PromoTicket } from "./promo-ticket";

export function PromoPopup() {
  const { activePromos, open, setOpen } = usePromoPopup();
  const [activeIndex, setActiveIndex] = useState(0);
  if (!activePromos.length) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="items-center justify-center">
        <DialogTitle className="sr-only">Featured visa and travel offers</DialogTitle>
        <DialogDescription className="sr-only">Browse current Way2Dream offers.</DialogDescription>
        <Button
          variant="inverse"
          size="icon"
          aria-label="Close"
          className="absolute end-4 top-4 z-30 rounded-pill"
          onClick={() => setOpen(false)}
        >
          <X aria-hidden="true" />
        </Button>
        <div className="w-full max-w-[22.5rem] pb-2 pt-8">
          <div className="relative mx-auto w-full">
            {activePromos.map((ticket, index) => {
              const front = index === activeIndex;
              return (
                <div
                  key={ticket.id}
                  onClick={() => !front && setActiveIndex(index)}
                  className={`${front ? "relative z-20" : "absolute inset-0 z-10 cursor-pointer"} ${front ? "rotate-0" : "translate-x-2 translate-y-2 rotate-3 opacity-80"} transition-all duration-200`}
                >
                  <div aria-hidden={!front} inert={!front} className={!front ? "pointer-events-none" : undefined}>
                    <PromoTicket ticket={ticket} onActionClick={() => setOpen(false)} />
                  </div>
                </div>
              );
            })}
          </div>
          {activePromos.length > 1 && (
            <div className="relative z-30 mt-3 flex min-h-11 items-center justify-center gap-2">
              {activePromos.map((ticket, index) => (
                <button
                  key={ticket.id}
                  type="button"
                  aria-label={`Show offer: ${ticket.headline}`}
                  aria-pressed={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                  className={`min-h-11 min-w-11 rounded-pill p-3 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${index === activeIndex ? "bg-card" : "bg-card/50"}`}
                >
                  <span className="block size-2 rounded-pill bg-primary" />
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
