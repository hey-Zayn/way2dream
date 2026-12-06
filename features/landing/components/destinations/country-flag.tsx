import { AE, AU, CA, DE, GB, JP, MY, US } from "country-flag-icons/react/3x2";
import type { CountryFlagProps } from "@/features/landing/types";

const flags = { GB, US, CA, AU, DE, AE, JP, MY };

/**
 * Decorative flag. `slice` makes the 3:2 flag fill a round container
 * (an <svg> ignores object-cover, so the crop is done with preserveAspectRatio).
 */
export function CountryFlag({ code }: CountryFlagProps) {
  if (!(code in flags)) return null;
  const Flag = flags[code as keyof typeof flags];

  return (
    <Flag
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className="block size-full"
    />
  );
}