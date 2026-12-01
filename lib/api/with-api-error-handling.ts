import { ApiError } from "@/lib/api/api-error";

type ApiHandler = (request: Request) => Promise<Response>;

export function withApiErrorHandling(handler: ApiHandler): ApiHandler {
  return async (request) => {
    try {
      return await handler(request);
    } catch (error: unknown) {
      if (error instanceof ApiError) {
        console.error("[api] error", {
          status: error.status,
          code: error.code,
          message: error.message,
          url: request.url,
        });
        return Response.json({ ok: false, message: error.message, code: error.code }, { status: error.status });
      }
      const details = typeof error === "object" && error !== null ? (error as { name?: unknown; code?: unknown }) : {};
      console.error("[api] unhandled", {
        name: typeof details.name === "string" ? details.name : "UnknownError",
        code: typeof details.code === "string" ? details.code : undefined,
      });
      return Response.json({ ok: false, message: "We couldn’t process your request right now." }, { status: 500 });
    }
  };
}
