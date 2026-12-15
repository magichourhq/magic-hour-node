/**
 * Controls the output video resolution. With no resolution or legacy quality override, Free requests use `480p` when `model` is omitted or set to `default`. Other requests default to `720p`.
 * When you choose a specific model on Free, pass `480p` explicitly for a model that supports it.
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
