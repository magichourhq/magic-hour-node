# v1.video-projects

## Module Functions

<!-- CUSTOM DOCS START -->

### Check results <a name="check-result"></a>

Poll the details API to check on the status of the rendering. Optionally can also download the output

#### Parameters

| Parameter           | Required | Description                                                                                          | Example          |
| ------------------- | :------: | ---------------------------------------------------------------------------------------------------- | ---------------- |
| `id`                |    ✓     | Unique ID of the image project. This value is returned by all of the POST APIs that create an image. | `"cuid-example"` |
| `waitForCompletion` |    ✗     | Whether to wait for the project to complete.                                                         | `True`           |
| `downloadOutputs`   |    ✗     | Whether to download the generated files                                                              | `True`           |
| `downloadDirectory` |    ✗     | Directory to save downloaded files (defaults to current directory)                                   | `"./outputs"`    |
| `maxWaitSeconds`    |    ✗     | Maximum seconds to keep polling. When it elapses, the latest response is returned                    | `600`            |

#### Synchronous Client

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });

const result = await client.v1.videoProjects.checkResult(
  { id: "cuid-example" },
  {
    waitForCompletion: true,
    downloadOutputs: true,
    downloadDirectory: ".",
  },
);
```

<!-- CUSTOM DOCS END -->

### Delete video <a name="delete"></a>

Delete the video project. This can’t be undone. A 204 confirms project deletion only. For completed projects, Magic Hour also attempts to remove output files.

**API Endpoint**: `DELETE /v1/video-projects/{id}`

#### Parameters

| Parameter | Required | Description                                                                                         | Example          |
| --------- | :------: | --------------------------------------------------------------------------------------------------- | ---------------- |
| `id`      |    ✓     | Unique ID of the video project. This value is returned by all of the POST APIs that create a video. | `"cuid-example"` |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.videoProjects.delete({ id: "cuid-example" });
```

### List video projects <a name="list"></a>

Returns the authenticated account's video projects, newest first. Deleted videos are not included. Filter by status, for example `complete` for finished videos. To get download URLs, pass a project's `id` to Get video details. To fetch the next page, pass the response's next_cursor as cursor.

**API Endpoint**: `GET /v1/video-projects`

#### Parameters

| Parameter | Required | Description                                                        | Example      |
| --------- | :------: | ------------------------------------------------------------------ | ------------ |
| `cursor`  |    ✗     | Opaque pagination cursor from the previous response's next_cursor. | `"string"`   |
| `limit`   |    ✗     | Maximum number of videos to return. Defaults to 20.                | `20`         |
| `status`  |    ✗     | Only return videos with this status.                               | `"complete"` |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.videoProjects.list();
```

#### Response

##### Type

[V1VideoProjectsListResponse](/src/types/v1-video-projects-list-response.ts)

##### Example

```typescript
{"items": [{"createdAt": "1970-01-01T00:00:00", "id": "cuid-example", "name": "Example Name", "status": "complete", "type": "FACE_SWAP"}], "nextCursor": "string"}
```

### Get video details <a name="get"></a>

Check the progress of a video project. The `downloads` field is populated after a successful render.

**Statuses**

- `queued` — waiting to start
- `rendering` — in progress
- `complete` — ready; see `downloads`
- `error` — a failure occurred (see `error`)
- `canceled` — user canceled
- `draft` — not used

**API Endpoint**: `GET /v1/video-projects/{id}`

#### Parameters

| Parameter | Required | Description                                                                                         | Example          |
| --------- | :------: | --------------------------------------------------------------------------------------------------- | ---------------- |
| `id`      |    ✓     | Unique ID of the video project. This value is returned by all of the POST APIs that create a video. | `"cuid-example"` |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.videoProjects.get({ id: "cuid-example" });
```

#### Response

##### Type

[V1VideoProjectsGetResponse](/src/types/v1-video-projects-get-response.ts)

##### Example

```typescript
{"createdAt": "1970-01-01T00:00:00", "creditsCharged": 450, "download": {"expiresAt": "2099-01-01T00:00:00.000Z", "url": "https://d28dkohlqf5vwj.cloudfront.net/api-assets/examples/face-swap-compressed.mp4"}, "downloads": [{"expiresAt": "2099-01-01T00:00:00.000Z", "url": "https://d28dkohlqf5vwj.cloudfront.net/api-assets/examples/face-swap-compressed.mp4"}], "enabled": true, "endSeconds": 5.0, "error": {"code": "no_source_face", "message": "Please use an image with a detectable face"}, "fps": 30.0, "height": 674, "id": "cuid-example", "name": "Example Name", "startSeconds": 0.0, "status": "complete", "totalFrameCost": 123, "type": "FACE_SWAP", "width": 1200}
```
