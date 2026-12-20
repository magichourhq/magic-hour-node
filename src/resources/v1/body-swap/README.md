# v1.body-swap

## Module Functions

<!-- CUSTOM DOCS START -->

### Body Swap Generate Workflow <a name="generate"></a>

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
const res = await client.v1.bodySwap.generate(
  {
    assets: {
      personFilePath: "/path/to/person.png",
      sceneFilePath: "/path/to/scene.png",
    },
    name: "My Body Swap image",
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

### Body Swap <a name="create"></a>

Swap a person into a scene image using Nano Banana 2 Lite (640px/1k) or Nano Banana 2.1 (2k/4k). Credits depend on `resolution` (from 50 credits at 640px upward).

**API Endpoint**: `POST /v1/body-swap`

#### Parameters

| Parameter           | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Example                                                                                   |
| ------------------- | :------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `assets`            |    ✓     | Person image and scene image for body swap                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `{"personFilePath": "api-assets/id/1234.png", "sceneFilePath": "api-assets/id/5678.png"}` |
| `└─ personFilePath` |    ✓     | Image of the person to place into the scene. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files). - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters. - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account. | `"api-assets/id/1234.png"`                                                                |
| `└─ sceneFilePath`  |    ✓     | Original scene image (background). Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files). - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters. - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.           | `"api-assets/id/5678.png"`                                                                |
| `resolution`        |    ✓     | Output resolution. On Free, use 640px. Resolution determines the credits charged.                                                                                                                                                                                                                                                                                                                                                                                                                                     | `"640px"`                                                                                 |
| `name`              |    ✗     | Give your image a custom name for easy identification.                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `"My Body Swap image"`                                                                    |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.bodySwap.create({
  assets: {
    personFilePath: "api-assets/id/1234.png",
    sceneFilePath: "api-assets/id/5678.png",
  },
  name: "My Body Swap image",
  resolution: "640px",
});
```

#### Response

##### Type

[V1BodySwapCreateResponse](/src/types/v1-body-swap-create-response.ts)

##### Example

```typescript
{"creditsCharged": 50, "frameCost": 123, "id": "cuid-example"}
```
