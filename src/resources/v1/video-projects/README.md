# v1.video-projects

## Module Functions

<!-- CUSTOM DOCS START -->

### Check results <a name="check-result"></a>

Poll the details API to check on the status of the rendering. Optionally can also download the output

#### Parameters

| Parameter           | Required | Description                                                                                           | Example          |
| ------------------- | :------: | ----------------------------------------------------------------------------------------------------- | ---------------- |
| `id`                |    ✓     | Unique ID of the image project. This value is returned by all of the POST APIs that create an image.  | `"cuid-example"` |
| `waitForCompletion` |    ✗     | Whether to wait for the project to complete.                                                          | `True`           |
| `downloadOutputs`   |    ✗     | Whether to download the generated files                                                               | `True`           |
| `downloadDirectory` |    ✗     | Directory to save downloaded files (defaults to current directory)                                    | `"./outputs"`    |
| `maxWaitSeconds`    |    ✗     | Maximum seconds to keep polling. Omit to poll until the project finishes. Must be a finite number > 0 | `600`            |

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

#### Polling deadline

`maxWaitSeconds` is opt-in. When omitted, `checkResult` polls until the project is `complete`, `error` or `canceled`, as before.

When set, `checkResult` stops polling once the budget is spent and throws `VideoProjectPollingTimeoutError`. This bounds client-side polling only:

- The project keeps running on the server. It is not canceled and has not failed.
- Nothing is generated again and no credits are charged again.
- Per-request HTTP timeouts are separate and unchanged. The deadline bounds the polling loop, not each request: a status request already in flight can finish after the deadline, subject to its own HTTP timeout and retries, so the actual wait can exceed `maxWaitSeconds` by up to one status request.
- The budget starts when polling begins, at the start of `checkResult`.
- The error exposes `projectId`, `status` (last known), `maxWaitSeconds` and `lastResponse`.
- Invalid values (not a number, `NaN`, `Infinity`, `0` or negative) throw before any status request is made (and, for `generate()`, before any upload or project creation).

```typescript
import { Client, VideoProjectPollingTimeoutError } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });

try {
  const result = await client.v1.videoProjects.checkResult(
    { id: "cuid-example" },
    { maxWaitSeconds: 600 },
  );
} catch (error) {
  if (error instanceof VideoProjectPollingTimeoutError) {
    // Still running on the server. Resume later with the same id.
    const result = await client.v1.videoProjects.checkResult({
      id: error.projectId,
    });
  } else {
    throw error;
  }
}
```

The same option is accepted by the `generate()` methods of video resources, where it applies to the polling step after the project is created. Time spent uploading files and creating the project is not counted, and an invalid value throws before any upload or project creation.

<!-- CUSTOM DOCS END -->

### Delete video <a name="delete"></a>

Permanently delete the rendered video. This action is not reversible, please be sure before deleting.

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
{"createdAt": "1970-01-01T00:00:00", "creditsCharged": 450, "download": {"expiresAt": "2024-10-19T05:16:19.027Z", "url": "https://videos.magichour.ai/id/output.mp4"}, "downloads": [{"expiresAt": "2024-10-19T05:16:19.027Z", "url": "https://videos.magichour.ai/id/output.mp4"}], "enabled": true, "endSeconds": 5.0, "error": {"code": "no_source_face", "message": "Please use an image with a detectable face"}, "fps": 30.0, "height": 960, "id": "cuid-example", "name": "Example Name", "startSeconds": 0.0, "status": "complete", "totalFrameCost": 123, "type": "FACE_SWAP", "width": 512}
```
