import { describe, expect, it } from "vitest";
import { ApiError } from "@/lib/api/api-error";
import { withApiErrorHandling } from "@/lib/api/with-api-error-handling";

const request = new Request("http://localhost/api/test");

describe("withApiErrorHandling", () => {
  it("returns known API errors without exposing internals", async () => {
    const response = await withApiErrorHandling(async () => {
      throw ApiError.badRequest("Invalid request.");
    })(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      message: "Invalid request.",
      code: "BAD_REQUEST",
    });
  });

  it("maps unknown errors to a safe response", async () => {
    const response = await withApiErrorHandling(async () => {
      throw new Error("database secret");
    })(request);

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      message: "We couldn’t process your request right now.",
    });
  });
});
