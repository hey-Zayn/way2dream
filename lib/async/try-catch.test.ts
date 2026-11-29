import { describe, expect, it } from "vitest";
import { tryCatch } from "./try-catch";

describe("tryCatch", () => {
  it("returns resolved data", async () => {
    await expect(tryCatch(Promise.resolve("ok"))).resolves.toEqual({ data: "ok", error: null });
  });

  it("returns rejected errors without throwing", async () => {
    const error = new Error("failed");

    await expect(tryCatch(Promise.reject(error))).resolves.toEqual({ data: null, error });
  });
});
