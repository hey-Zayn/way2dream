import { tryCatch } from "@/lib/async/try-catch";
import { ApiError } from "@/lib/api/api-error";

type ApiHandler = (request: Request) => Promise<Response>;

export function withApiErrorHandling(handler: ApiHandler): ApiHandler {
  return async (request) => {
    const result = await tryCatch(handler(request));

    if (result.data !== null) {
      return result.data;
    }

    if (result.error instanceof ApiError) {
      return Response.json(
        { ok: false, message: result.error.message, code: result.error.code },
        { status: result.error.status },
      );
    }

    return Response.json(
      { ok: false, message: "We couldn’t process your request right now." },
      { status: 500 },
    );
  };
}
