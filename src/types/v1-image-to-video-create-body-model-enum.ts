/**
 * The AI model to use for video generation.
 *
 * * `default`: selects a model based on your account's model access, resolution, and duration. A qualifying credit pack purchase or a successful Auto Reload gives a Free account Creator-level model access.
 * * `gemini-omni-1.2`: Best for precise clips up to 15s, references, and high-resolution output.
 * * `happywan`: Clips up to 45 seconds with native audio and end-frame control.
 * * `kling-2.6`: Best for action, motion blur, and controlled camera moves.
 * * `kling-3.0`: Best for cinematic stories, references, and optional audio.
 * * `kling-4.0`: Create cinematic videos with image and video references and optional audio.
 * * `kling-4.5-preview`: Create videos up to 45 seconds with native dialogue, music, and sound effects.
 * * `ltx-2.5`: Fastest for general scenes, long clips, audio, and rapid iteration.
 * * `minimax-h3`: Great for reference-driven clips with native audio and longer durations.
 * * `seedance-1.5`: Best for smooth, consistent motion with an end frame.
 * * `seedance-2.0`: Best for reference-led clips with precise subject control.
 * * `seedance-2.0-fast`: Fast reference-led clips with consistent motion and audio.
 * * `seedance-2.0-mini`: Faster reference-led clips with consistent motion and audio.
 * * `seedance-2.5`: Best for premium realism, detail, and natural motion.
 * * `veo3.1`: Best for romantic interactions and expressive action, with realistic detail.
 * * `veo3.1-lite`: Balanced realism and audio at a lower cost than Veo 3.1.
 * * `wan-2.2`: Best for physical motion, action, and camera movement.
 * * `wan-3.0`: High-quality video with native audio, long clips, and end-frame control.
 *
 * The legacy value `sora-2` runs `minimax-h3` and uses that model's limits and credit rates.
 *
 * If you specify the deprecated model value that includes the `-audio` suffix, this will be the same as included `audio` as `true`.
 */
export type V1ImageToVideoCreateBodyModelEnum =
  | "default"
  | "gemini-omni-1.1"
  | "gemini-omni-1.2"
  | "happywan"
  | "kling-1.6"
  | "kling-2.5"
  | "kling-2.5-audio"
  | "kling-2.6"
  | "kling-3.0"
  | "kling-4.0"
  | "kling-4.5-preview"
  | "ltx-2"
  | "ltx-2.3"
  | "ltx-2.5"
  | "minimax-h3"
  | "seedance"
  | "seedance-1.5"
  | "seedance-2.0"
  | "seedance-2.0-fast"
  | "seedance-2.0-mini"
  | "seedance-2.5"
  | "sora-2"
  | "veo3.1"
  | "veo3.1-audio"
  | "veo3.1-lite"
  | "wan-2.2"
  | "wan-3.0";
