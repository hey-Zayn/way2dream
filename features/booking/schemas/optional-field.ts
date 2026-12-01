import { z } from "zod";

export function optionalField<T extends z.ZodTypeAny>(schema: T) {
  return z
    .union([schema, z.literal("")])
    .optional()
    .transform((value) => (value === "" ? undefined : value));
}
