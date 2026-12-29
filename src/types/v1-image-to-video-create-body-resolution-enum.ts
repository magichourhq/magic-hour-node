/**
 * If you omit the resolution and legacy quality settings, the API uses `720p` for models that support it and the lowest supported resolution for other models. On Free before a qualifying credit pack purchase or successful Auto Reload, the API uses `480p` instead. Estimates and `insufficient_credits` responses include the priced `model` and `resolution`. Send both in the create request to keep that price after buying credits.
 *
 * * **`gemini-omni-1.2`**: Supports 360p, 720p, 1080p, 4k.
 * * **`happywan`**: Supports 480p, 720p, 1080p.
 * * **`kling-2.6`**: Supports 720p, 1080p.
 * * **`kling-3.0`**: Supports 720p, 1080p, 4k.
 * * **`kling-4.0`**: Supports 720p, 1080p.
 * * **`kling-4.5-preview`**: Supports 480p, 1080p.
 * * **`ltx-2.5`**: Supports 480p, 720p, 1080p.
 * * **`minimax-h3`**: Supports 480p, 720p, 1080p.
 * * **`seedance-1.5`**: Supports 480p, 720p, 1080p.
 * * **`seedance-2.0`**: Supports 480p, 720p, 1080p, 4k.
 * * **`seedance-2.0-fast`**: Supports 480p, 720p.
 * * **`seedance-2.0-mini`**: Supports 480p, 720p.
 * * **`seedance-2.5`**: Supports 480p, 720p, 1080p, 4k.
 * * **`veo3.1`**: Supports 720p, 1080p.
 * * **`veo3.1-lite`**: Supports 720p, 1080p.
 * * **`wan-2.2`**: Supports 480p, 720p, 1080p.
 * * **`wan-3.0`**: Supports 480p, 720p, 1080p.
 *
 */
export type V1ImageToVideoCreateBodyResolutionEnum =
  | "1080p"
  | "360p"
  | "480p"
  | "4k"
  | "720p";
