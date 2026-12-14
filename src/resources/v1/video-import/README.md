# v1.video-import

## Module Functions

<!-- CUSTOM DOCS START -->

### Video Import Generate Workflow <a name="generate"></a>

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
const res = await client.v1.videoImport.generate(
  {
    assets: {
      imageFilePath: "/path/to/1234.png",
      videoFilePath: "/path/to/1234.mp4",
    },
    endSeconds: 5.0,
    name: "My Video Import video",
  },
  {
    waitForCompletion: true,
    downloadOutputs: true,
    downloadDirectory: ".",
  },
);
```

<!-- CUSTOM DOCS END -->

### Import Video <a name="create"></a>

Turn an uploaded video into a completed video project, so it can be downloaded and appears in the project history. Nothing is generated and no credits are charged.

**API Endpoint**: `POST /v1/video-import`

#### Parameters

| Parameter          | Required | Description                                                                      | Example                                                  |
| ------------------ | :------: | -------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `assets`           |    ✓     |                                                                                  | `{"imageFilePath": "string", "videoFilePath": "string"}` |
| `└─ imageFilePath` |    ✓     | Poster image shown for the video. The file_path returned by the upload urls API. | `"string"`                                               |
| `└─ videoFilePath` |    ✓     | Video to import. The file_path returned by the upload urls API.                  | `"string"`                                               |
| `endSeconds`       |    ✓     | End time of your clip (seconds). Must be greater than start_seconds.             | `5.0`                                                    |
| `name`             |    ✗     | Give your video a custom name for easy identification.                           | `"My Video Import video"`                                |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.videoImport.create({
  assets: { imageFilePath: "string", videoFilePath: "string" },
  endSeconds: 5.0,
  name: "My Video Import video",
});
```

#### Response

##### Type

[V1VideoImportCreateResponse](/src/types/v1-video-import-create-response.ts)

##### Example

```typescript
{"creditsCharged": 450, "estimatedFrameCost": 123, "id": "cuid-example"}
```
