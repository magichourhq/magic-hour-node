import { JSON_PATTERN } from "./content-type";
import type { RequestConfig } from "./core-client";

export class ApiError extends Error {
  request: RequestConfig;
  response: Response;

  constructor(request: RequestConfig, response: Response, reason?: string) {
    super(
      `${response.status} was returned from ${request.method} ${request.path}${
        reason ? `: ${reason}` : ""
      }`,
    );
    this.request = request;
    this.response = response;
    // Requests can contain API keys and responses can include private query strings.
    Object.defineProperties(this, {
      request: { enumerable: false },
      response: { enumerable: false },
    });
  }
}

/**
 * Adds the API's `message` to the error text. Reading a body uses it up, so the
 * error gets a fresh copy of the response that callers can still read.
 */
export async function toApiError(
  request: RequestConfig,
  response: Response,
): Promise<ApiError> {
  if (!JSON_PATTERN.test(response.headers.get("content-type") ?? "")) {
    return new ApiError(request, response);
  }
  // A connection that drops partway can leave the read waiting forever
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), 5000);
  });
  const text = await Promise.race([response.text(), timeout])
    .catch(() => null)
    .finally(() => clearTimeout(timer));
  if (text === null) {
    return new ApiError(request, response);
  }
  const ResponseClass = response.constructor as typeof Response;
  const copy = new ResponseClass(text, response);
  let reason: string | undefined;
  try {
    reason = JSON.parse(text).message;
  } catch {
    // Not valid JSON: the status alone has to do
  }
  return new ApiError(request, copy, reason);
}
