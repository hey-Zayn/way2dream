import { Clock3, Mail, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/site";

/** Slim info strip above the main bar (hidden on small screens). */
export function NavbarTopBar() {
    const item =
        "inline-flex items-center gap-2 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-full";

    return (
        <div className="border-b border-border/70 bg-surface-soft">
            <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-6 px-4 text-xs font-medium text-body sm:px-6 md:px-8">
                <div className="flex min-w-0 items-center gap-5 lg:gap-7">
                    <span className="inline-flex items-center gap-2">
                        <Clock3 aria-hidden="true" className="size-3.5 text-primary" />
                        <span className="truncate">{siteConfig.hours}</span>
                    </span>
                    <a href={siteConfig.phoneHref} className={item}>
                        <Phone aria-hidden="true" className="size-3.5 text-primary" />
                        {siteConfig.phone}
                    </a>
                    <a href={`mailto:${siteConfig.email}`} className={`${item} hidden xl:inline-flex`}>
                        <Mail aria-hidden="true" className="size-3.5 text-primary" />
                        {siteConfig.email}
                    </a>
                </div>

                <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${item} shrink-0 font-semibold text-heading`}
                >
                    <span
                        aria-hidden="true"
                        className="flex size-5 items-center justify-center rounded-full bg-[#25D366] text-white"
                    >
                        <MessageCircle className="size-3" />
                    </span>
                    Chat on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
            </div>
        </div>
    );
}