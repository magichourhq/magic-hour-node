# v1.face-swap-photo

## Module Functions

<!-- CUSTOM DOCS START -->

### Face Swap Photo Generate Workflow <a name="generate"></a>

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
const res = await client.v1.faceSwapPhoto.generate(
  {
    assets: {
      faceSwapMode: "all-faces",
      sourceFilePath: "/path/to/1234.png",
      targetFilePath: "/path/to/1234.png",
    },
    name: "My Face Swap image",
    resolution: "640px",
  },
  {
    waitForCompletion: true,
    downloadOutputs: true,
    downloadDirectory: ".",
  },
);
```

<!-- CUSTOM DOCS END -->

### Face Swap Photo <a name="create"></a>

Create a face swap photo. Photos start at 10 credits. Cost depends on the selected resolution.

**API Endpoint**: `POST /v1/face-swap-photo`

#### Parameters

| Parameter           | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Example                                                                                                                 |
| ------------------- | :------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `assets`            |    ✓     | Provide the assets for face swap photo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `{"faceSwapMode": "all-faces", "sourceFilePath": "api-assets/id/1234.png", "targetFilePath": "api-assets/id/1234.png"}` |
| `└─ faceMappings`   |    ✗     | This is the array of face mappings used for multiple face swap. The value is required if `face_swap_mode` is `individual-faces`.                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `[{"newFace": "api-assets/id/1234.png", "originalFace": "api-assets/id/0-0.png"}]`                                      |
| `└─ faceSwapMode`   |    ✗     | Choose how to swap faces: - **all-faces** (recommended) — swap all detected faces using one replacement image - **individual-faces** — specify exact mappings using `face_mappings`                                                                                                                                                                                                                                                                                                                                                                                                    | `"all-faces"`                                                                                                           |
| `└─ sourceFilePath` |    ✗     | This is the image from which the face is extracted. The value is required if `face_swap_mode` is `all-faces`. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files). - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters. - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account. | `"api-assets/id/1234.png"`                                                                                              |
| `└─ targetFilePath` |    ✓     | This is the image where the face from the source image will be placed. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files). - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters. - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.                                        | `"api-assets/id/1234.png"`                                                                                              |
| `name`              |    ✗     | Give your image a custom name for easy identification.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `"My Face Swap image"`                                                                                                  |
| `resolution`        |    ✗     | 1k and higher require a paid account. Omit this field to keep the default resolution limit and flat rate.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `"640px"`                                                                                                               |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.faceSwapPhoto.create({
  assets: {
    faceSwapMode: "all-faces",
    sourceFilePath: "api-assets/id/1234.png",
    targetFilePath: "api-assets/id/1234.png",
  },
  name: "My Face Swap image",
  resolution: "640px",
});
```

#### Response

##### Type

[V1FaceSwapPhotoCreateResponse](/src/types/v1-face-swap-photo-create-response.ts)

##### Example

```typescript
{"creditsCharged": 10, "frameCost": 123, "id": "cuid-example"}
```
