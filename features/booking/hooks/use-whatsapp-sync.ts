"use client";

import { useEffect, useState } from "react";
import type { UseFormSetValue } from "react-hook-form";
import type { BookingFormValues } from "@/features/booking/types";

export function useWhatsAppSync(phone: string | undefined, setValue: UseFormSetValue<BookingFormValues>) {
  const [sameAsPhone, setSameAsPhone] = useState(false);
  useEffect(() => {
    if (sameAsPhone) setValue("whatsapp", phone, { shouldValidate: true, shouldDirty: true });
  }, [phone, sameAsPhone, setValue]);
  return { sameAsPhone, setSameAsPhone };
}
