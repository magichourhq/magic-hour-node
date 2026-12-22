# v1.ai-face-editor

## Module Functions

<!-- CUSTOM DOCS START -->

### AI Face Editor Generate Workflow <a name="generate"></a>

The workflow performs the following action

1. upload local assets to Magic Hour storage. So you can pass in a local path instead of having to upload files yourself
2. trigger a generation
3. poll for a completion status. This is configurable
4. if success, download the output to local directory

> [!TIP]
> This is the recommended way to use the SDK unless you have specific needs where it is necessary to split up the actions.

#### Parameters

In addition to the parameters listed in the `create` section below, `generate` introduces 3 new parameters:

- `waitForCompletion` (boolean, default true): Whether to wait for the project to complete.
- `downloadOutputs` (boolean, default true): Whether to download the generated files
- `downloadDirectory` (string, optional): Directory to save downloaded files (defaults to current directory)

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.aiFaceEditor.generate(
  {
    assets: { imageFilePath: "/path/to/1234.png" },
    name: "My Face Editor image",
    style: {
      enhanceFace: false,
      eyeGazeHorizontal: 0.0,
      eyeGazeVertical: 0.0,
      eyeOpenRatio: 0.0,
      eyebrowDirection: 0.0,
      headPitch: 0.0,
      headRoll: 0.0,
      headYaw: 0.0,
      lipOpenRatio: 0.0,
      mouthGrim: 0.0,
      mouthPositionHorizontal: 0.0,
      mouthPositionVertical: 0.0,
      mouthPout: 0.0,
      mouthPurse: 0.0,
      mouthSmile: 0.0,
    },
  },
  {
    waitForCompletion: true,
    downloadOutputs: true,
    downloadDirectory: ".",
  },
);
```

<!-- CUSTOM DOCS END -->

### AI Face Editor <a name="create"></a>

Edit facial features of an image using AI. Each edit costs 1 frame. The height/width of the output image depends on your subscription. Please refer to our [pricing](https://magichour.ai/pricing) page for more details

**API Endpoint**: `POST /v1/ai-face-editor`

#### Parameters

| Parameter                    | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Example                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------- | :------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `assets`                     |    ✓     | Provide the assets for face editor                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `{"imageFilePath": "api-assets/id/1234.png"}`                                                                                                                                                                                                                                                                                            |
| `└─ imageFilePath`           |    ✓     | This is the image whose face will be edited. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files). - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters. - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account. | `"api-assets/id/1234.png"`                                                                                                                                                                                                                                                                                                               |
| `style`                      |    ✓     | Face editing parameters                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `{"enhanceFace": false, "eyeGazeHorizontal": 0.0, "eyeGazeVertical": 0.0, "eyeOpenRatio": 0.0, "eyebrowDirection": 0.0, "headPitch": 0.0, "headRoll": 0.0, "headYaw": 0.0, "lipOpenRatio": 0.0, "mouthGrim": 0.0, "mouthPositionHorizontal": 0.0, "mouthPositionVertical": 0.0, "mouthPout": 0.0, "mouthPurse": 0.0, "mouthSmile": 0.0}` |
| `└─ enhanceFace`             |    ✗     | Enhance face features                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `false`                                                                                                                                                                                                                                                                                                                                  |
| `└─ eyeGazeHorizontal`       |    ✗     | Horizontal eye gaze (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ eyeGazeVertical`         |    ✗     | Vertical eye gaze (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ eyeOpenRatio`            |    ✗     | Eye open ratio (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ eyebrowDirection`        |    ✗     | Eyebrow direction (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ headPitch`               |    ✗     | Head pitch (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ headRoll`                |    ✗     | Head roll (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ headYaw`                 |    ✗     | Head yaw (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ lipOpenRatio`            |    ✗     | Lip open ratio (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ mouthGrim`               |    ✗     | Mouth grim (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ mouthPositionHorizontal` |    ✗     | Horizontal mouth position (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ mouthPositionVertical`   |    ✗     | Vertical mouth position (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ mouthPout`               |    ✗     | Mouth pout (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ mouthPurse`              |    ✗     | Mouth purse (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `└─ mouthSmile`              |    ✗     | Mouth smile (-100 to 100), in increments of 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `0.0`                                                                                                                                                                                                                                                                                                                                    |
| `name`                       |    ✗     | Give your image a custom name for easy identification.                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `"My Face Editor image"`                                                                                                                                                                                                                                                                                                                 |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.aiFaceEditor.create({
  assets: { imageFilePath: "api-assets/id/1234.png" },
  name: "My Face Editor image",
  style: {
    enhanceFace: false,
    eyeGazeHorizontal: 0.0,
    eyeGazeVertical: 0.0,
    eyeOpenRatio: 0.0,
    eyebrowDirection: 0.0,
    headPitch: 0.0,
    headRoll: 0.0,
    headYaw: 0.0,
    lipOpenRatio: 0.0,
    mouthGrim: 0.0,
    mouthPositionHorizontal: 0.0,
    mouthPositionVertical: 0.0,
    mouthPout: 0.0,
    mouthPurse: 0.0,
    mouthSmile: 0.0,
  },
});
```

#### Response

##### Type

[V1AiFaceEditorCreateResponse](/src/types/v1-ai-face-editor-create-response.ts)

##### Example

```typescript
{"creditsCharged": 1, "frameCost": 123, "id": "cuid-example"}
```
