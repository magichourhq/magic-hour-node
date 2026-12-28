# v1.files.upload-urls

## Module Functions

### Generate asset upload urls <a name="create"></a>

Generates a list of pre-signed upload URLs for the assets required. This API is only necessary if you want to upload to Magic Hour's storage. Refer to the [Input Files Guide](https://docs.magichour.ai/integration/inputs-and-outputs) for more details.

The response array will match the order of items in the request body.

**Valid file extensions per asset type**:

- video: mp4, m4v, mov, webm
- audio: mp3, wav, aac, flac, webm, weba, m4a, opus, ogg, oga, aiff, amr
- image: png, jpg, jpeg, jpe, jfif, heic, heif, webp, avif, jp2, tiff, tif, bmp
- gif: gif, webp, webm

> Note: `gif` is only supported for face swap API `video_file_path` field.

To upload an MP4 with `PUT`, run this in Bash from the folder containing `video.mp4`. At the prompt, paste the full `upload_url` for that video, including its query string, without quotes. The URL authorizes the upload. Keep it private and omit your API key.

```bash
(
  IFS= read -rsp "Paste upload_url: " upload_url || exit 1
  printf '\n' >&2
  status=$(curl --disable --silent --show-error --globoff --proto '=https' \
    --upload-file video.mp4 --output /dev/null --write-out '%{http_code}' \
    --url "$upload_url") || exit 1
  if [[ "$status" != 2?? ]]; then
    echo "Upload failed (HTTP $status)" >&2
    exit 1
  fi
  echo "Upload complete"
)
```

After the upload succeeds, use the `file_path` from the same response item as your project input.

**API Endpoint**: `POST /v1/files/upload-urls`

#### Parameters

| Parameter | Required | Description                                                                                         | Example                                                                          |
| --------- | :------: | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `items`   |    ✓     | The list of assets to upload. The response array will match the order of items in the request body. | `[{"extension": "mp4", "type": "video"}, {"extension": "mp3", "type": "audio"}]` |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.files.uploadUrls.create({
  items: [
    { extension: "mp4", type: "video" },
    { extension: "mp3", type: "audio" },
  ],
});
```

#### Response

##### Type

[V1FilesUploadUrlsCreateResponse](/src/types/v1-files-upload-urls-create-response.ts)

##### Example

```typescript
{"items": [{"expiresAt": "2024-07-25T16:56:21.932Z", "filePath": "api-assets/id/video.mp4", "uploadUrl": "https://videos.magichour.ai/api-assets/id/video.mp4?auth-value=1234567890"}, {"expiresAt": "2024-07-25T16:56:21.932Z", "filePath": "api-assets/id/audio.mp3", "uploadUrl": "https://videos.magichour.ai/api-assets/id/audio.mp3?auth-value=1234567890"}]}
```
