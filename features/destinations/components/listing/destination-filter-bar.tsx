"use client";
import { Briefcase, Building2, GraduationCap, Plane, Users } from "lucide-react";
import { memo } from "react";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Chip } from "@/components/ui/chip";
import { destinationRegions, type DestinationFilterBarProps } from "../../types";
import { DestinationSearch } from "./destination-search";
const visaOptions = [{ value: "study", label: "Study", icon: GraduationCap }, { value: "work", label: "Work", icon: Briefcase }, { value: "visit", label: "Visit", icon: Plane }, { value: "business", label: "Business", icon: Building2 }, { value: "family", label: "Family", icon: Users }] as const;
function getVisaCount(counts: DestinationFilterBarProps["counts"]["visaTypes"], value: string) {
  return counts[value as keyof typeof counts] ?? 0;
}
export const DestinationFilterBar = memo(function DestinationFilterBar({ query, region, visaType, sort, counts, onQueryChange, onRegionChange, onVisaTypeChange, onSortChange }: DestinationFilterBarProps) {
  return <Card className="gap-5 border border-border p-4 sm:p-6"><DestinationSearch query={query} onQueryChange={onQueryChange} /><div className="grid gap-5 lg:grid-cols-[1fr_1fr_auto]"><div><p className="mb-2 text-sm font-semibold text-heading">Region</p><div className="flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">{[<Chip key="all" value="" label="All regions" selected={!region} count={Object.values(counts.regions).reduce((a, b) => a + b, 0)} onPressedChange={onRegionChange} />, ...destinationRegions.map((item) => <Chip key={item} value={item} label={item} selected={region === item} count={counts.regions[item]} disabled={counts.regions[item] === 0} onPressedChange={onRegionChange} />)]}</div></div><div><p className="mb-2 text-sm font-semibold text-heading">Visa type</p><div className="flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">{visaOptions.map(({ value, label, icon }) => <Chip key={value} value={value} label={label} icon={icon} selected={visaType === value} count={getVisaCount(counts.visaTypes, value)} disabled={getVisaCount(counts.visaTypes, value) === 0} onPressedChange={onVisaTypeChange} />)}</div></div><div className="self-end"><label className="mb-2 block text-sm font-semibold text-heading" htmlFor="destination-sort">Sort by</label><Select value={sort} onValueChange={onSortChange}><SelectTrigger id="destination-sort" aria-label="Sort destinations"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="popular">Popular first</SelectItem><SelectItem value="name">A to Z</SelectItem></SelectContent></Select></div></div></Card>;
});
