/**
 * The AI model to use for image editing. Each model has different capabilities and costs.
 *
 * **Models:**
 * - `default` - Use the model we recommend, which will change over time. This is recommended unless you need a specific model. This is the default behavior. Paid requests with more than 3 input images or a saved item use `nano-banana`.
 * - `flux-2-klein` - from 5 credits/image
 *   - Supported resolutions: 640px, 1k, 2k
 *   - Available for tiers: free, creator, pro, business
 *   - Max additional input images: 5
 * - `flux-3-klein` - from 5 credits/image
 *   - Supported resolutions: 640px, 1k, 2k
 *   - Available for tiers: free, creator, pro, business
 *   - Max additional input images: 1
 * - `gpt-image-2` - from 50 credits/image
 *   - Supported resolutions: 640px, 1k, 2k, 4k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `gpt-image-2.5-flare` - from 100 credits/image
 *   - Supported resolutions: 640px, 1k, 2k, 4k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `gpt-image-2.6-sunburst` - from 100 credits/image
 *   - Supported resolutions: 1k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 4
 * - `krea-2` - from 10 credits/image
 *   - Supported resolutions: 640px, 1k
 *   - Available for tiers: free, creator, pro, business
 *   - Max additional input images: 1
 * - `mai-image-2.7` - from 75 credits/image
 *   - Supported resolutions: 1k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 4
 * - `mai-image-2.7-flash` - from 25 credits/image
 *   - Supported resolutions: 1k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 4
 * - `nano-banana` - from 50 credits/image
 *   - Supported resolutions: 640px, 1k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `nano-banana-2` - from 100 credits/image
 *   - Supported resolutions: 640px, 1k, 2k, 4k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `nano-banana-2-lite` - from 50 credits/image
 *   - Supported resolutions: 640px, 1k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `nano-banana-2.1` - from 50 credits/image
 *   - Supported resolutions: 640px, 1k, 2k, 4k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `nano-banana-3` - from 50 credits/image
 *   - Supported resolutions: 640px, 1k, 2k, 4k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `nano-banana-pro` - from 150 credits/image
 *   - Supported resolutions: 1k, 2k, 4k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `qwen-edit` - from 10 credits/image
 *   - Supported resolutions: 640px, 1k, 2k
 *   - Available for tiers: free, creator, pro, business
 *   - Max additional input images: 2
 * - `qwen-image-2.1` - from 10 credits/image
 *   - Supported resolutions: 640px, 1k, 2k
 *   - Available for tiers: free, creator, pro, business
 *   - Max additional input images: 2
 * - `seedream-v4` - from 40 credits/image
 *   - Supported resolutions: 640px, 1k, 2k, 4k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `seedream-v4.5` - from 50 credits/image
 *   - Supported resolutions: 640px, 1k, 2k, 4k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `seedream-v5-flash` - from 30 credits/image
 *   - Supported resolutions: 640px, 1k, 2k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 * - `seedream-v5-pro` - from 75 credits/image
 *   - Supported resolutions: 640px, 1k, 2k
 *   - Available for tiers: creator, pro, business
 *   - Max additional input images: 9
 *
 */
export type V1AiImageEditorCreateBodyModelEnum =
  | "default"
  | "flux-2-klein"
  | "flux-3-klein"
  | "gpt-image-2"
  | "gpt-image-2.5-flare"
  | "gpt-image-2.6-sunburst"
  | "krea-2"
  | "mai-image-2.7"
  | "mai-image-2.7-flash"
  | "nano-banana"
  | "nano-banana-2"
  | "nano-banana-2-lite"
  | "nano-banana-2.1"
  | "nano-banana-3"
  | "nano-banana-pro"
  | "qwen-edit"
  | "qwen-image-2.1"
  | "seedream-v4"
  | "seedream-v4.5"
  | "seedream-v5-flash"
  | "seedream-v5-pro";
