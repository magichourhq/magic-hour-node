/**
 * Choose how to swap faces:
 * - **all-faces** (recommended) — swap all detected faces using one replacement image
 * - **individual-faces** — specify exact mappings using `face_mappings`
 */
export type V1FaceSwapCreateBodyAssetsFaceSwapModeEnum =
  | "all-faces"
  | "individual-faces";
