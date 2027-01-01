/**
 * Maximum resolution (longest edge) for the output image.
 *
 * **Options:**
 * - `640px` — up to 640px
 * - `1k` — up to 1024px
 * - `2k` — up to 2048px
 * - `4k` — up to 4096px
 * - `auto` — **Deprecated.** Mapped server-side from your subscription tier to the best matching resolution the model supports
 *
 * **Per-model support:**
 * - `flux-2-klein` - 640px, 1k, 2k
 * - `flux-3-klein` - 640px, 1k, 2k
 * - `flux-schnell` - 640px, 1k, 2k
 * - `gpt-image-2` - 640px, 1k, 2k, 4k
 * - `gpt-image-2.5-flare` - 640px, 1k, 2k, 4k
 * - `gpt-image-2.6-sunburst` - 1k
 * - `krea-2` - 640px, 1k
 * - `mai-image-2.7` - 1k
 * - `mai-image-2.7-flash` - 1k
 * - `nano-banana` - 640px, 1k
 * - `nano-banana-2` - 640px, 1k, 2k, 4k
 * - `nano-banana-2-lite` - 640px, 1k
 * - `nano-banana-2.1` - 640px, 1k, 2k, 4k
 * - `nano-banana-3` - 640px, 1k, 2k, 4k
 * - `nano-banana-pro` - 1k, 2k, 4k
 * - `qwen-image-2.1` - 640px, 1k, 2k
 * - `seedream-v4` - 640px, 1k, 2k, 4k
 * - `seedream-v4.5` - 640px, 1k, 2k, 4k
 * - `seedream-v5-flash` - 640px, 1k, 2k
 * - `seedream-v5-pro` - 640px, 1k, 2k
 * - `z-image-turbo` - 640px, 1k, 2k
 *
 * Note: Resolution availability depends on the model and your subscription tier.
 */
export type V1AiImageGeneratorCreateBodyResolutionEnum =
  | "1k"
  | "2k"
  | "4k"
  | "640px"
  | "auto";
