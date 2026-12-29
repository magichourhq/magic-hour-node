# v1.head-swap

## Module Functions

### Head Swap <a name="create"></a>

Swap a head onto a body image. Images start at 10 credits. Cost depends on the selected resolution.

**API Endpoint**: `POST /v1/head-swap`

#### Parameters

| Parameter         | Required | Deprecated | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Example                                                                                |
| ----------------- | :------: | :--------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `assets`          |    ✓     |     ✗      | Provide the body and head images for head swap                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `{"bodyFilePath": "api-assets/id/1234.png", "headFilePath": "api-assets/id/5678.png"}` |
| `└─ bodyFilePath` |    ✓     |     —      | Image that receives the swapped head. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files). - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters. - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.   | `"api-assets/id/1234.png"`                                                             |
| `└─ headFilePath` |    ✓     |     —      | Image of the head to place on the body. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files). - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters. - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account. | `"api-assets/id/5678.png"`                                                             |
| `maxResolution`   |    ✗     |     ✓      | Deprecated: use `resolution`. Still accepted with Qwen Edit as a larger-dimension cap, limited by your plan (up to 2048px). Ignored when `resolution` is provided.                                                                                                                                                                                                                                                                                                                                               | `123`                                                                                  |
| `name`            |    ✗     |     ✗      | Give your image a custom name for easy identification.                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `"My Head Swap image"`                                                                 |
| `resolution`      |    ✗     |     ✗      | Use `640px` or omit all size settings for Qwen Image 2.1. It keeps the body image's shape with a 640px long edge. In group photos it targets the largest detected person, and other people may also change. `1k` and `2k` use Qwen Edit and require a paid account.                                                                                                                                                                                                                                              | `"640px"`                                                                              |

#### Example Snippet

```typescript
import { Client } from "magic-hour";

const client = new Client({ token: process.env["API_TOKEN"]!! });
const res = await client.v1.headSwap.create({
  assets: {
    bodyFilePath: "api-assets/id/1234.png",
    headFilePath: "api-assets/id/5678.png",
  },
  name: "My Head Swap image",
  resolution: "640px",
});
```

#### Response

##### Type

[V1HeadSwapCreateResponse](/src/types/v1-head-swap-create-response.ts)

##### Example

```typescript
{"creditsCharged": 10, "frameCost": 123, "id": "cuid-example"}
```
