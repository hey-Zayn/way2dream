import { Check, Clock3, MessageCircleMore, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { bookingConfig, planNames } from "@/config/booking";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export function BookingSidebar() {
  return (
    <aside className="grid min-w-0 content-start gap-5 lg:sticky lg:top-24">
      <Card>
        <CardHeader>
          <CardTitle className="text-h3">What to expect</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          {[
            "We learn about your plans and profile.",
            "We identify practical preparation priorities.",
            "We agree on a clear next step together.",
          ].map((item, index) => (
            <div key={item} className="flex gap-3 text-sm leading-relaxed text-body">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-pill bg-primary/10 text-xs font-semibold text-primary">
                {index + 1}
              </span>
              <span>{item}</span>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-h3">Your appointment</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex items-center gap-3 text-sm text-body">
            <Clock3 className="size-5 text-primary" />
            <span>
              {bookingConfig.dayStart}–{bookingConfig.dayEnd} PKT · {siteConfig.hours}
            </span>
          </div>
          <div className="grid gap-2 text-sm text-body">
            <p className="font-semibold text-heading">Plans available</p>
            {Object.values(planNames).map((plan) => (
              <p key={plan} className="flex items-center gap-2">
                <Check className="size-4 text-primary" />
                {plan}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="bg-brand-deep text-primary-foreground">
        <CardContent className="grid gap-4">
          <div>
            <p className="font-heading text-h3 font-semibold">Need help booking?</p>
            <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
              Talk to our team if you are unsure which option fits.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <Button asChild variant="inverse" size="sm">
              <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer">
                <MessageCircleMore /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="inverse" size="sm">
              <a href={siteConfig.phoneHref}>
                <Phone /> {siteConfig.phone}
              </a>
            </Button>
          </div>
          <p className="border-t border-primary-foreground/15 pt-4 text-xs leading-relaxed text-primary-foreground/75">
            We don&apos;t guarantee visa outcomes. We provide honest assessment and preparation guidance.
          </p>
        </CardContent>
      </Card>
    </aside>
  );
}
