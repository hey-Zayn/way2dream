import type { CountryItem } from "@/features/landing/data/countries";
import { MAP_COLS, MAP_ROWS, WORLD_DOTS_PATH, projectToMap } from "@/features/landing/data/world-map";

type CountryMapProps = {
  countries: CountryItem[];
  activeSlug: string | null;
  reduceMotion: boolean;
  onActive: (slug: string | null) => void;
};

export function CountryMap({ countries, activeSlug, reduceMotion, onActive }: CountryMapProps) {
  const pins = countries.filter((country) => country.featured || country.slug === activeSlug);
  const mapFade = "radial-gradient(ellipse 85% 95% at 50% 30%, black 55%, transparent 100%)";

  return (
    <div
      className="relative mx-auto mt-10 w-full max-w-5xl sm:mt-14"
      style={{ aspectRatio: `${MAP_COLS} / ${MAP_ROWS}` }}
    >
      <div aria-hidden="true" className="absolute inset-0" style={{ maskImage: mapFade, WebkitMaskImage: mapFade }}>
        <svg
          viewBox={`-0.5 -0.5 ${MAP_COLS} ${MAP_ROWS}`}
          className="block h-full w-full text-heading/20"
          role="presentation"
        >
          <path d={WORLD_DOTS_PATH} fill="none" stroke="currentColor" strokeWidth={0.62} strokeLinecap="round" />
        </svg>
      </div>
      <div aria-hidden="true" className="absolute inset-0">
        {pins.map((country) => (
          <MapPin
            key={country.slug}
            country={country}
            active={country.slug === activeSlug}
            reduceMotion={reduceMotion}
            onEnter={() => onActive(country.slug)}
            onLeave={() => onActive(null)}
          />
        ))}
      </div>
    </div>
  );
}

function MapPin({
  country,
  active,
  reduceMotion,
  onEnter,
  onLeave,
}: {
  country: CountryItem;
  active: boolean;
  reduceMotion: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const { x, y } = projectToMap(country.lng, country.lat);
  return (
    <span
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${active ? "z-20" : "z-10"}`}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <span className="relative flex items-center justify-center p-2">
        {active && !reduceMotion ? <span className="absolute size-5 animate-ping rounded-full bg-primary/40" /> : null}
        <span
          className={`relative rounded-full bg-primary ring-2 ring-background transition-transform duration-300 ${active ? "size-3.5 scale-110 shadow-cta sm:size-4" : "size-2.5 shadow-card sm:size-3"}`}
        />
      </span>
      {active ? (
        <span className="absolute bottom-full start-1/2 mb-0.5 -translate-x-1/2 whitespace-nowrap rounded-pill bg-heading px-3 py-1.5 text-xs font-semibold text-background rtl:translate-x-1/2">
          {country.name}
        </span>
      ) : null}
    </span>
  );
}
