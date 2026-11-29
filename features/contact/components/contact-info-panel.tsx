import { Clock3, MapPin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function ContactInfoPanel() {
  return <div><h2 className="font-heading text-h2 font-semibold tracking-tight text-heading">How can we help?</h2><p className="mt-5 max-w-sm text-base leading-relaxed text-body">Share a few details and our team will get back to you with clear, honest guidance.</p><div className="mt-10 space-y-6 border-t border-border pt-7"><div className="flex gap-3"><Clock3 className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" /><div><h3 className="font-heading text-h3 font-semibold text-heading">Opening hours</h3><p className="mt-1 text-sm text-body">{siteConfig.hours}</p></div></div>{siteConfig.offices.length ? <div className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" /><div><h3 className="font-heading text-h3 font-semibold text-heading">Our offices</h3>{siteConfig.offices.map((office) => <div key={office.name} className="mt-2"><p className="text-sm text-body">{office.name}</p><Button asChild variant="link" size="sm" className="mt-1 px-0"><Link href={office.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</Link></Button></div>)}</div></div> : null}</div></div>;
}
