import { zodTransform } from "make-api-request-js";
import * as z from "zod";

/**
 * Provide the assets for clothes changer
 */
export type V1AiClothesChangerCreateBodyAssets = {
  /**
   * The image of the outfit. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  garmentFilePath: string;
  /**
   * Type of clothing item to swap. If not provided, swaps the entire outfit.
   * * `upper_body` - for shirts/jackets
   * * `lower_body` - for pants/skirts
   * * `dresses` - for entire outfit (deprecated, use `entire_outfit` instead)
   * * `entire_outfit` - for entire outfit
   */
  garmentType?:
    | ("dresses" | "entire_outfit" | "lower_body" | "upper_body")
    | undefined;
  /**
   * The image with the person. Use one of these [input file options](https://docs.magichour.ai/integration/inputs-and-outputs#input-files).
   *
   * - A direct file URL. The URL path must end in a supported extension. Keep any signed query parameters.
   * - The `file_path` from a [completed upload](https://docs.magichour.ai/integration/inputs-and-outputs#upload-process) or a compatible [saved asset](https://docs.magichour.ai/integration/inputs-and-outputs#reuse-saved-assets) on the same account.
   */
  personFilePath: string;
};

/**
 * @internal
 * V1AiClothesChangerCreateBodyAssets without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1AiClothesChangerCreateBodyAssets = {
  garment_file_path: string;
  garment_type?:
    | ("dresses" | "entire_outfit" | "lower_body" | "upper_body")
    | undefined;
  person_file_path: string;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1AiClothesChangerCreateBodyAssets
 */
const SchemaIn$V1AiClothesChangerCreateBodyAssets: z.ZodType<
  V1AiClothesChangerCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    garment_file_path: z.string(),
    garment_type: z
      .enum(["dresses", "entire_outfit", "lower_body", "upper_body"])
      .optional(),
    person_file_path: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      garment_file_path: "garmentFilePath",
      garment_type: "garmentType",
      person_file_path: "personFilePath",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1AiClothesChangerCreateBodyAssets
 */
const SchemaOut$V1AiClothesChangerCreateBodyAssets: z.ZodType<
  External$V1AiClothesChangerCreateBodyAssets, // output type of this zod object
  z.ZodTypeDef,
  V1AiClothesChangerCreateBodyAssets // the object to be transformed
> = z
  .object({
    garmentFilePath: z.string(),
    garmentType: z
      .enum(["dresses", "entire_outfit", "lower_body", "upper_body"])
      .optional(),
    personFilePath: z.string(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      garmentFilePath: "garment_file_path",
      garmentType: "garment_type",
      personFilePath: "person_file_path",
    });
  });

export const Schemas$V1AiClothesChangerCreateBodyAssets = {
  in: SchemaIn$V1AiClothesChangerCreateBodyAssets,
  out: SchemaOut$V1AiClothesChangerCreateBodyAssets,
};
