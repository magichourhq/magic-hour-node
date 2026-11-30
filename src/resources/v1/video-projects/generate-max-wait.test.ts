import { readdirSync, readFileSync } from "fs";
import Client from "magic-hour";
import { FilesClient } from "magic-hour/resources/v1/files";
import { VideoProjectsClient } from "magic-hour/resources/v1/video-projects";
import { join } from "path";

// Every helper whose generate() polls a video project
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

// Superset request: each helper reads only the asset paths it needs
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

describe("Video generate maxWaitSeconds", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("should cover every helper that polls video projects", () => {
    const v1Dir = join(__dirname, "..");
    const found = readdirSync(v1Dir)
      .filter((dir) => {
        try {
          return readFileSync(
            join(v1Dir, dir, "resource-client.ts"),
            "utf8",
          ).includes("new VideoProjectsClient(");
        } catch {
          return false;
        }
      })
      .map((dir) => dir.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()));

    expect(found.sort()).toEqual([...VIDEO_HELPERS].sort());
  });

  describe.each(VIDEO_HELPERS)("%s.generate", (name) => {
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
      "should reject invalid value %p before upload, create and polling",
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

    test("should reject a non-number value before upload and create", async () => {
      const { helper, upload, create } = setup();

      await expect(
        helper.generate(buildRequest(), { maxWaitSeconds: "5" as any }),
      ).rejects.toBeInstanceOf(TypeError);

      expect(upload).not.toHaveBeenCalled();
      expect(create).not.toHaveBeenCalled();
    });

    test("should forward a valid value to checkResult and not to create", async () => {
      const { helper, create, checkResult } = setup();

      await helper.generate(buildRequest(), { maxWaitSeconds: 12.5 });

      expect(create).toHaveBeenCalledTimes(1);
      expect(create.mock.calls[0]![1]).not.toHaveProperty("maxWaitSeconds");
      expect(checkResult).toHaveBeenCalledWith(
        { id: "p1" },
        expect.objectContaining({ maxWaitSeconds: 12.5 }),
      );
    });

    test("should leave maxWaitSeconds undefined when omitted", async () => {
      const { helper, checkResult } = setup();

      await helper.generate(buildRequest());

      expect(checkResult.mock.calls[0]![1]!.maxWaitSeconds).toBeUndefined();
    });
  });
});
