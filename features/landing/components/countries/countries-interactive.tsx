"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { CountryRegion } from "@/features/landing/data/countries";
import { COUNTRIES } from "@/features/landing/data/countries";
import { CountryMap } from "./country-map";
import { CountryRegionList } from "./country-region-list";

const regions: Array<{ title: CountryRegion; columns?: boolean }> = [
  { title: "North America" },
  { title: "Oceania" },
  { title: "Asia" },
  { title: "Middle East" },
  { title: "Europe", columns: true },
];

export function CountriesInteractive() {
  const reduceMotion = Boolean(useReducedMotion());
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const byRegion = (region: CountryRegion) => COUNTRIES.filter((country) => country.region === region);

  return (
    <>
      <CountryMap countries={COUNTRIES} activeSlug={activeSlug} reduceMotion={reduceMotion} onActive={setActiveSlug} />
      <div className="relative z-10 -mt-2 sm:-mt-8 lg:-mt-14">
        <h3 className="text-center font-heading text-h3 font-semibold text-heading">Choose your country</h3>
        <div className="mx-auto mt-8 grid max-w-5xl gap-x-10 gap-y-9 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-8">
            {regions.slice(0, 2).map((region) => (
              <CountryRegionList
                key={region.title}
                {...region}
                countries={byRegion(region.title)}
                onActive={setActiveSlug}
              />
            ))}
          </div>
          <div className="space-y-8">
            {regions.slice(2, 4).map((region) => (
              <CountryRegionList
                key={region.title}
                {...region}
                countries={byRegion(region.title)}
                onActive={setActiveSlug}
              />
            ))}
          </div>
          <div className="sm:col-span-2">
            <CountryRegionList {...regions[4]} countries={byRegion("Europe")} onActive={setActiveSlug} />
          </div>
        </div>
      </div>
    </>
  );
}
