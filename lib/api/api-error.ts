export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string,
  ) {
    super(message);
    this.name = "ApiError";
  }

  static badRequest(message = "Invalid request.") {
    return new ApiError(message, 400, "BAD_REQUEST");
  }

  static serviceUnavailable(message = "The service is temporarily unavailable.") {
    return new ApiError(message, 503, "SERVICE_UNAVAILABLE");
  }
}
