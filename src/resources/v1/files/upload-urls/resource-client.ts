import { types } from "magic-hour";
import {
  ApiPromise,
  CoreClient,
  CoreResourceClient,
  RequestOptions,
  ResourceClientOptions,
} from "magic-hour/core";
import * as requests from "magic-hour/resources/v1/files/upload-urls/request-types";
import { Schemas$V1FilesUploadUrlsCreateBody } from "magic-hour/types/v1-files-upload-urls-create-body";
import { Schemas$V1FilesUploadUrlsCreateResponse } from "magic-hour/types/v1-files-upload-urls-create-response";

export class UploadUrlsClient extends CoreResourceClient {
  constructor(coreClient: CoreClient, opts: ResourceClientOptions) {
    super(coreClient, opts);
  }

  /**
   * Generate asset upload urls
   *
   * Generates a list of pre-signed upload URLs for the assets required. This API is only necessary if you want to upload to Magic Hour's storage. Refer to the [Input Files Guide](https://docs.magichour.ai/integration/inputs-and-outputs) for more details.
   *
   * The response array will match the order of items in the request body.
   *
   * **Valid file extensions per asset type**:
   * - video: mp4, m4v, mov, webm
   * - audio: mp3, wav, aac, flac, webm, weba, m4a, opus, ogg, oga, aiff, amr
   * - image: png, jpg, jpeg, jpe, jfif, heic, heif, webp, avif, jp2, tiff, tif, bmp
   * - gif: gif, webp, webm
   *
   * > Note: `gif` is only supported for face swap API `video_file_path` field.
   *
   * To upload an MP4 with `PUT`, run this in Bash from the folder containing `video.mp4`. At the prompt, paste the full `upload_url` for that video, including its query string, without quotes. The URL authorizes the upload. Keep it private and omit your API key.
   *
   * ```bash
   * (
   *   IFS= read -rsp "Paste upload_url: " upload_url || exit 1
   *   printf '\n' >&2
   *   status=$(curl --disable --silent --show-error --globoff --proto '=https' \
   *     --upload-file video.mp4 --output /dev/null --write-out '%{http_code}' \
   *     --url "$upload_url") || exit 1
   *   if [[ "$status" != 2?? ]]; then
   *     echo "Upload failed (HTTP $status)" >&2
   *     exit 1
   *   fi
   *   echo "Upload complete"
   * )
   * ```
   *
   * After the upload succeeds, use the `file_path` from the same response item as your project input.
   *
   *
   * POST /v1/files/upload-urls
   */
  create(
    request: requests.CreateRequest,
    opts?: RequestOptions,
  ): ApiPromise<types.V1FilesUploadUrlsCreateResponse> {
    return this._client.makeRequest({
      method: "post",
      path: "/v1/files/upload-urls",
      auth: ["bearerAuth"],
      contentType: "application/json",
      body: Schemas$V1FilesUploadUrlsCreateBody.out.parse(request),
      responseSchema: Schemas$V1FilesUploadUrlsCreateResponse.in,
      opts,
    });
  }
}
