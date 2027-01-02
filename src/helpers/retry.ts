import { ApiError, RUNTIME } from "magic-hour/core";
import { sleep } from "magic-hour/helpers/sleep";
import { getLogger } from "magic-hour/logger";

// About seven seconds in total, then the error is thrown as usual
const RETRY_DELAYS_MS = [1000, 2000, 4000];

const isTemporary = (error: unknown): boolean => {
  if (error instanceof ApiError) {
    return [429, 500, 502, 503, 504].includes(error.response.status);
  }
  if (!(error instanceof Error)) {
    return false;
  }
  return (
    (error.name === "FetchError" &&
      "type" in error &&
      error.type === "system") ||
    error.name === "AbortError" ||
    (RUNTIME.type !== "node" && error.name === "TypeError")
  );
};

/**
 * Run a read that is safe to repeat, trying again when the connection drops or the
 * server is briefly unavailable. Never use it for a request that creates something.
 *
 * @param read - The read to run
 * @param deadline - Epoch milliseconds after which the error is thrown instead
 * @param retryHttpErrors - Whether this helper owns HTTP status retries
 */
export async function retryRead<T>(
  read: () => PromiseLike<T>,
  deadline = Infinity,
  retryHttpErrors = true,
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await read();
    } catch (error) {
      const delay = RETRY_DELAYS_MS[attempt];
      const remaining = deadline - Date.now();
      if (
        delay === undefined ||
        remaining <= 0 ||
        (!retryHttpErrors && error instanceof ApiError) ||
        !isTemporary(error)
      ) {
        throw error;
      }
      const reason =
        error instanceof ApiError
          ? error.response.status
          : Object.getPrototypeOf(error)?.constructor?.name;
      getLogger().warn(`Request failed (${reason}), trying again`);
      await sleep(Math.min(delay, remaining));
    }
  }
}
