import { ApiError } from "magic-hour/core";
import { sleep } from "magic-hour/helpers/sleep";
import { getLogger } from "magic-hour/logger";

// About a minute in total, then the error is thrown as usual
const RETRY_DELAYS_MS = [1000, 2000, 4000, 8000, 15000, 30000];

const isTemporary = (error: unknown): boolean => {
  if (error instanceof ApiError) {
    return [429, 500, 502, 503, 504].includes(error.response.status);
  }
  // Dropped connection or timeout: node-fetch, aborted request, built-in fetch
  return (
    error instanceof Error &&
    ["FetchError", "AbortError", "TypeError"].includes(error.name)
  );
};

/**
 * Run a read that is safe to repeat, trying again when the connection drops or the
 * server is briefly unavailable. Never use it for a request that creates something.
 *
 * @param read - The read to run
 * @param deadline - Epoch milliseconds after which the error is thrown instead
 */
export async function retryRead<T>(
  read: () => PromiseLike<T>,
  deadline = Infinity,
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await read();
    } catch (error) {
      const delay = RETRY_DELAYS_MS[attempt];
      const remaining = deadline - Date.now();
      if (delay === undefined || remaining <= 0 || !isTemporary(error)) {
        throw error;
      }
      getLogger().warn(`Request failed (${error}), trying again`);
      await sleep(Math.min(delay, remaining));
    }
  }
}
