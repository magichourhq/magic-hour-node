import Client from "magic-hour";
import { FaceSwapClient } from "magic-hour/resources/v1/face-swap";
import { FilesClient } from "magic-hour/resources/v1/files";
import { TextToVideoClient } from "magic-hour/resources/v1/text-to-video";
import { VideoProjectsClient } from "magic-hour/resources/v1/video-projects";

afterEach(() => {
  jest.restoreAllMocks();
});

describe("video generate forwards maxWaitSeconds to checkResult only", () => {
  test("text-to-video", async () => {
    const client = new Client({ token: "API_TOKEN" });
    const create = jest
      .spyOn(TextToVideoClient.prototype, "create")
      .mockResolvedValue({ id: "p-1" } as any);
    const checkResult = jest
      .spyOn(VideoProjectsClient.prototype, "checkResult")
      .mockResolvedValue({ id: "p-1", status: "complete" } as any);

    await client.v1.textToVideo.generate(
      {
        endSeconds: 5,
        orientation: "landscape",
        style: { prompt: "a dog running" },
      } as any,
      { maxWaitSeconds: 30, waitForCompletion: true },
    );

    expect(create).toHaveBeenCalledTimes(1);
    expect(create.mock.calls[0]![1]).not.toHaveProperty("maxWaitSeconds");
    expect(checkResult).toHaveBeenCalledWith(
      { id: "p-1" },
      expect.objectContaining({ maxWaitSeconds: 30, waitForCompletion: true }),
    );
  });

  test("face-swap", async () => {
    const client = new Client({ token: "API_TOKEN" });
    jest
      .spyOn(FilesClient.prototype, "uploadFile")
      .mockResolvedValue("api-assets/x");
    const create = jest
      .spyOn(FaceSwapClient.prototype, "create")
      .mockResolvedValue({ id: "p-2" } as any);
    const checkResult = jest
      .spyOn(VideoProjectsClient.prototype, "checkResult")
      .mockResolvedValue({ id: "p-2", status: "complete" } as any);

    await client.v1.faceSwap.generate(
      {
        assets: {
          faceSwapMode: "all-faces",
          imageFilePath: "api-assets/img.png",
          videoFilePath: "api-assets/vid.mp4",
          videoSource: "file",
        },
        endSeconds: 5,
        startSeconds: 0,
      } as any,
      { maxWaitSeconds: 12.5 },
    );

    expect(create.mock.calls[0]![1]).not.toHaveProperty("maxWaitSeconds");
    expect(checkResult).toHaveBeenCalledWith(
      { id: "p-2" },
      expect.objectContaining({ maxWaitSeconds: 12.5 }),
    );
  });

  test("omitted maxWaitSeconds stays undefined", async () => {
    const client = new Client({ token: "API_TOKEN" });
    jest
      .spyOn(TextToVideoClient.prototype, "create")
      .mockResolvedValue({ id: "p-3" } as any);
    const checkResult = jest
      .spyOn(VideoProjectsClient.prototype, "checkResult")
      .mockResolvedValue({ id: "p-3", status: "complete" } as any);

    await client.v1.textToVideo.generate({} as any);

    expect(checkResult.mock.calls[0]![1]!.maxWaitSeconds).toBeUndefined();
  });
});
