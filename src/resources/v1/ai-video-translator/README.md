# v1.ai-video-translator

## Module Functions

<!-- CUSTOM DOCS START -->

### Generate video translation <a name="generate"></a>

`generate` uploads a local video, creates a translation job, waits for completion, and downloads the output. `assets.videoFilePath` also accepts a URL or previously uploaded `api-assets` path. Set `waitForCompletion` or `downloadOutputs` to `false` to skip either step.

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.aiVideoTranslator.generate({
  assets: { videoFilePath: "/path/to/video.mp4" },
  endSeconds: 5.0,
  targetLanguage: "Spanish",
  startSeconds: 0.0,
});
```

<!-- CUSTOM DOCS END -->

### AI Video Translator <a name="create"></a>

Dub a source video's speech into a supported target language while preserving the speaker's voice and synchronizing lip movements. Supply assets.video_file_path, target_language and end_seconds; start_seconds selects the segment's start. Translation, voice preservation and lip sync are included in one operation, so separate voice cloning and lip-sync jobs are unnecessary for the same dub. For an already prepared replacement recording, use the Lip Sync API instead. Costs credits and returns a project ID; poll GET /v1/video-projects/{id} for status and downloads. Read the parameter definitions for current language, duration, resolution and plan constraints. Review translated meaning, voice likeness and lip timing in the finished video.

**API Endpoint**: `POST /v1/ai-video-translator`

#### Parameters

| Parameter          | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Example                                       |
| ------------------ | :------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `assets`           |    ✓     | Source video for the translation job.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `{"videoFilePath": "api-assets/id/1234.mp4"}` |
| `└─ videoFilePath` |    ✓     | Source video containing the speech to translate. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files). - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters. - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account. | `"api-assets/id/1234.mp4"`                    |
| `endSeconds`       |    ✓     | End time of your clip (seconds). Must be greater than start_seconds. The clip must be 1-30 seconds long.                                                                                                                                                                                                                                                                                                                                                                                                                  | `5.0`                                         |
| `targetLanguage`   |    ✓     | Language to translate the video's speech into.                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `"Spanish"`                                   |
| `name`             |    ✗     | Give your video a custom name for easy identification.                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `"My Video Translator video"`                 |
| `resolution`       |    ✗     | Output video resolution. Defaults to 480p. 720p and 1080p require a paid account.                                                                                                                                                                                                                                                                                                                                                                                                                                         | `"480p"`                                      |
| `startSeconds`     |    ✗     | Start time of your clip (seconds). Must be ≥ 0.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `0.0`                                         |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.aiVideoTranslator.create({
  assets: { videoFilePath: "api-assets/id/1234.mp4" },
  endSeconds: 5.0,
  name: "My Video Translator video",
  resolution: "480p",
  startSeconds: 0.0,
  targetLanguage: "Spanish",
});
```

#### Response

##### Type

[V1AiVideoTranslatorCreateResponse](/src/types/v1-ai-video-translator-create-response.ts)

##### Example

```typescript
{"creditsCharged": 450, "estimatedFrameCost": 123, "id": "cuid-example"}
```
