/**
 * The aspect ratio of the output image(s). If not specified, defaults to `auto`. Ignored for `flux-2-klein`, `krea-2`, `mai-image-2.7`, and `mai-image-2.7-flash` when an input image is provided; the output keeps the source image's aspect ratio.
 */
export type V1AiImageEditorCreateBodyAspectRatioEnum =
  | "16:9"
  | "1:1"
  | "2:3"
  | "3:2"
  | "4:3"
  | "4:5"
  | "9:16"
  | "auto";
