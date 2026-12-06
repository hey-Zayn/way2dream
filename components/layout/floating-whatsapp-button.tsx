import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppHref, siteConfig } from "@/config/site";

export function FloatingWhatsAppButton() {
  return (
    <Button asChild size="icon" className="fixed right-4 bg-green-600 hover:bg-green-700 bottom-4 z-50 shadow-float sm:right-6 sm:bottom-6">
      <a
        href={getWhatsAppHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp at ${siteConfig.whatsappNumber}`}
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </Button>
  );
}
