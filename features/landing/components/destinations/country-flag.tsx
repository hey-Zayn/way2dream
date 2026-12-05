import { AE, AU, CA, DE, GB, JP, MY, US } from "country-flag-icons/react/3x2";
import type { CountryFlagProps } from "@/features/landing/types";
const flags = { GB, US, CA, AU, DE, AE, JP, MY };
export function CountryFlag({ code }: CountryFlagProps) {
  if (!(code in flags)) return null;
  const Flag = flags[code as keyof typeof flags];
  return Flag ? <Flag aria-hidden="true" className="size-full object-cover" /> : null;
}
