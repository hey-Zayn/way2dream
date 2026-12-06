import { AE, AU, CA, DE, GB, JP, MY, US } from "country-flag-icons/react/3x2";
import type { DestinationFlagProps } from "../../types";

const flags = { GB, US, CA, AU, DE, AE, JP, MY };

export function DestinationFlag({ code }: DestinationFlagProps) {
  if (!(code in flags)) return <span className="text-xs font-semibold">{code}</span>;
  const Flag = flags[code as keyof typeof flags];
  return <Flag aria-hidden="true" preserveAspectRatio="xMidYMid slice" className="block size-full" />;
}
