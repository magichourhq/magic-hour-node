# v1.video-import

## Module Functions

### Import Video <a name="create"></a>

Turn an uploaded video into a completed video project, so it can be downloaded and appears in the project history. Nothing is generated and no credits are charged.

**API Endpoint**: `POST /v1/video-import`

#### Parameters

| Parameter          | Required | Description                                                                      | Example                                                                                  |
| ------------------ | :------: | -------------------------------------------------------------------------------- |------------------------------------------------------------------------------------------|
| `assets`           |    ✓     |                                                                                  | `{"imageFilePath": "api-assets/id/1234.png", "videoFilePath": "api-assets/id/1234.mp4"}` |
| `└─ imageFilePath` |    ✓     | Poster image shown for the video. The file_path returned by the upload urls API. | `"api-assets/id/1234.png"`                                                               |
| `└─ videoFilePath` |    ✓     | Video to import. The file_path returned by the upload urls API.                  | `"api-assets/id/1234.mp4"`                                                               |
| `endSeconds`       |    ✓     | End time of your clip (seconds). Must be greater than start_seconds.             | `5.0`                                                                                    |
| `name`             |    ✗     | Give your video a custom name for easy identification.                           | `"My Video Import video"`                                                                |

#### Example Snippet

Set `API_TOKEN` to your Magic Hour API key. Save a poster as `poster.png` and a video at least five seconds long as `video.mp4` in your working directory. The example uploads both files and passes the returned paths to `create`.

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.videoImport.create({
  assets: {
    imageFilePath: await client.v1.files.uploadFile("poster.png"),
    videoFilePath: await client.v1.files.uploadFile("video.mp4"),
  },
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
