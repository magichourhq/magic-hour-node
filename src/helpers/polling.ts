import type { types } from "magic-hour";

/**
 * Thrown when `maxWaitSeconds` elapses before a video project reaches a
 * terminal status. The project keeps running on the server. Resume with
 * `client.v1.videoProjects.checkResult({ id })`.
 */
export class VideoProjectPollingTimeoutError extends Error {
  constructor(
    public readonly projectId: string,
    public readonly status: string,
    public readonly maxWaitSeconds: number,
    public readonly lastResponse: types.V1VideoProjectsGetResponse,
  ) {
    super(
      `Stopped polling video project ${projectId} after ${maxWaitSeconds} seconds (last status: ${status}). The project is still running on the server and was not canceled. Resume waiting with client.v1.videoProjects.checkResult({ id: "${projectId}" }).`,
    );
    this.name = "VideoProjectPollingTimeoutError";
  }
}

export function validateMaxWaitSeconds(value: unknown): void {
  if (value === undefined) return;
  if (typeof value !== "number") {
    throw new TypeError(
      `maxWaitSeconds must be a number, received ${typeof value}`,
    );
  }
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(
      `maxWaitSeconds must be a finite number greater than 0, received ${value}`,
    );
  }
}
