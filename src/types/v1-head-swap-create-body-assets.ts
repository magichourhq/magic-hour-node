import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the body and head images for head swap
 */
export type V1HeadSwapCreateBodyAssets = {
  /**
   * Image that receives the swapped head. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  bodyFilePath: string;
  /**
   * Image of the head to place on the body. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  headFilePath: string;
};

/**
 * @internal
 * V1HeadSwapCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1HeadSwapCreateBodyAssets = {
  body_file_path: string;
  head_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1HeadSwapCreateBodyAssets
 */
const SchemaIn$V1HeadSwapCreateBodyAssets: z.ZodType<
  V1HeadSwapCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    body_file_path: z.string(),
    head_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      body_file_path: "bodyFilePath",
      head_file_path: "headFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1HeadSwapCreateBodyAssets
 */
const SchemaOut$V1HeadSwapCreateBodyAssets: z.ZodType<
  External$V1HeadSwapCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1HeadSwapCreateBodyAssets // the object to be transformed
> = z
  .object({
    bodyFilePath: z.string(),
    headFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      bodyFilePath: "body_file_path",
      headFilePath: "head_file_path",
    });
  });

export const Schemas$V1HeadSwapCreateBodyAssets = {
  in: SchemaIn$V1HeadSwapCreateBodyAssets,
  out: SchemaOut$V1HeadSwapCreateBodyAssets,
};
