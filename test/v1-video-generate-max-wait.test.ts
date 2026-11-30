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

const VIDEO_HELPERS = [
  "aiTalkingPhoto",
  "aiUgcAd",
  "aiVideoEditor",
  "aiVideoTranslator",
  "aiVideoUpscaler",
  "animation",
  "audioToVideo",
  "autoSubtitleGenerator",
  "characterReplace",
  "faceSwap",
  "imageToVideo",
  "lipSync",
  "textToVideo",
  "videoToVideo",
] as const;

// Superset request: every helper reads only the asset paths it needs, extra keys are ignored.
const buildRequest = () =>
  ({
    assets: {
      audioFilePath: "api-assets/a.mp3",
      imageFilePath: "api-assets/i.png",
      videoFilePath: "api-assets/v.mp4",
    },
    endSeconds: 5,
    startSeconds: 0,
  }) as any;

describe.each(VIDEO_HELPERS)("%s.generate maxWaitSeconds", (name) => {
  const setup = () => {
    const client = new Client({ token: "API_TOKEN" });
    const helper = (client.v1 as any)[name];
    const upload = jest
      .spyOn(FilesClient.prototype, "uploadFile")
      .mockResolvedValue("api-assets/uploaded");
    const create = jest
      .spyOn(helper, "create")
      .mockResolvedValue({ id: "p1" } as any);
    const checkResult = jest
      .spyOn(VideoProjectsClient.prototype, "checkResult")
      .mockResolvedValue({ id: "p1", status: "complete" } as any);
    return { helper, upload, create, checkResult };
  };

  test.each([-1, 0, Number.NaN, Number.POSITIVE_INFINITY])(
    "invalid value %p throws before upload, create and polling",
    async (value) => {
      const { helper, upload, create, checkResult } = setup();

      await expect(
        helper.generate(buildRequest(), { maxWaitSeconds: value }),
      ).rejects.toBeInstanceOf(RangeError);

      expect(upload).not.toHaveBeenCalled();
      expect(create).not.toHaveBeenCalled();
      expect(checkResult).not.toHaveBeenCalled();
    },
  );

  test("non-number value throws TypeError before upload and create", async () => {
    const { helper, upload, create } = setup();

    await expect(
      helper.generate(buildRequest(), { maxWaitSeconds: "5" as any }),
    ).rejects.toBeInstanceOf(TypeError);

    expect(upload).not.toHaveBeenCalled();
    expect(create).not.toHaveBeenCalled();
  });

  test("valid value is forwarded to checkResult and not to create", async () => {
    const { helper, create, checkResult } = setup();

    await helper.generate(buildRequest(), { maxWaitSeconds: 12.5 });

    expect(create).toHaveBeenCalledTimes(1);
    expect(create.mock.calls[0]![1]).not.toHaveProperty("maxWaitSeconds");
    expect(checkResult).toHaveBeenCalledWith(
      { id: "p1" },
      expect.objectContaining({ maxWaitSeconds: 12.5 }),
    );
  });
});
