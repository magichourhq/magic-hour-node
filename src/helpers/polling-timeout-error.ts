import type { types } from "magic-hour";

/**
 * Thrown when the client-side polling deadline (`maxWaitSeconds`) elapses
 * before a video project reaches a terminal status.
 *
 * The project is still running on the server and has not been canceled.
 * Resume polling with `client.v1.videoProjects.checkResult({ id })`.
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
