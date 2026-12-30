/**
 * Defaults to `gemini-omni-1.2` with a paid plan, a qualifying credit pack purchase or a successful Auto Reload. Otherwise, the default is `ltx-2.5`.
 *
 * * `gemini-omni-1.2`: Best for precise clips up to 15s, references, and high-resolution output. Requires Creator-level model access or higher.
 * * `wan-3.0`: High-quality video with native audio, long clips, and end-frame control. Requires Creator-level model access or higher.
 * * `happywan`: Clips up to 45 seconds with native audio and end-frame control. Requires Creator-level model access or higher.
 * * `ltx-2.5`: Fastest for general scenes, long clips, audio, and rapid iteration.
 * * `kling-4.0`: Create cinematic videos with image and video references and optional audio. Requires Creator-level model access or higher.
 */
export type V1AiVideoEditorCreateBodyModelEnum =
  | "gemini-omni"
  | "gemini-omni-1.1"
  | "gemini-omni-1.2"
  | "happywan"
  | "kling-4.0"
  | "ltx-2.3"
  | "ltx-2.5"
  | "wan-3.0";
