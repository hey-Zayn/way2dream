import Image from "next/image";
import Link from "next/link";
import type { CountryItem, CountryRegion } from "@/features/landing/data/countries";

type CountryRegionListProps = {
  title: CountryRegion;
  countries: CountryItem[];
  columns?: boolean;
  onActive: (slug: string | null) => void;
};

export function CountryRegionList({ title, countries, columns = false, onActive }: CountryRegionListProps) {
  return (
    <div>
      <h3 className="border-b border-border/70 pb-2 text-sm font-semibold text-primary">{title}</h3>
      <ul className={`mt-3 grid gap-x-8 ${columns ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-2" : "grid-cols-1"}`}>
        {countries.map((country) => (
          <li key={country.slug}>
            <Link
              href={`/visas/${country.slug}`}
              onMouseEnter={() => onActive(country.slug)}
              onMouseLeave={() => onActive(null)}
              onFocus={() => onActive(country.slug)}
              onBlur={() => onActive(null)}
              className="group flex min-h-9 items-center gap-2.5 rounded-sm py-1 text-sm font-medium text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Image
                src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                alt=""
                width={24}
                height={16}
                loading="lazy"
                unoptimized
                className="h-4 w-6 shrink-0 rounded-sm object-cover ring-1 ring-black/10"
              />
              <span className="truncate">{country.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
