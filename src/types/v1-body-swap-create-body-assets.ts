import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Person image and scene image for body swap
 */
export type V1BodySwapCreateBodyAssets = {
  /**
   * Image of the person to place into the scene. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  personFilePath: string;
  /**
   * Original scene image (background). Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  sceneFilePath: string;
};

/**
 * @internal
 * V1BodySwapCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1BodySwapCreateBodyAssets = {
  person_file_path: string;
  scene_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1BodySwapCreateBodyAssets
 */
const SchemaIn$V1BodySwapCreateBodyAssets: z.ZodType<
  V1BodySwapCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    person_file_path: z.string(),
    scene_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      person_file_path: "personFilePath",
      scene_file_path: "sceneFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1BodySwapCreateBodyAssets
 */
const SchemaOut$V1BodySwapCreateBodyAssets: z.ZodType<
  External$V1BodySwapCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1BodySwapCreateBodyAssets // the object to be transformed
> = z
  .object({
    personFilePath: z.string(),
    sceneFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      personFilePath: "person_file_path",
      sceneFilePath: "scene_file_path",
    });
  });

export const Schemas$V1BodySwapCreateBodyAssets = {
  in: SchemaIn$V1BodySwapCreateBodyAssets,
  out: SchemaOut$V1BodySwapCreateBodyAssets,
};
