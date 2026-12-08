import { zodTransform } from "make-api-request-js";
import * as z from "zod";

import {
  External$V1CharacterReplaceCreateBodyStylePointsItem,
  Schemas$V1CharacterReplaceCreateBodyStylePointsItem,
  V1CharacterReplaceCreateBodyStylePointsItem,
} from "./v1-character-replace-create-body-style-points-item";

/**
 * Optional style controls for replace vs animate mode and subject selection.
 */
export type V1CharacterReplaceCreateBodyStyle = {
  /**
   * Processing mode. `replace` swaps the detected subject with your reference character. `animate` transfers motion from the video onto your character image.
   */
  mode?: ("animate" | "replace") | undefined;
  /**
   * On-frame markers for manual subject selection. Required when `selection_mode` is `point`. Ignored when `selection_mode` is `auto` or omitted. Rejected for models without subject selection (supported by `wan-animate`, `minimax-h3`). `minimax-h3` subject `points` are `replace`-only; `animate` with `selection_mode` `point` returns 422, and with `auto` or no `selection_mode` the points are ignored. MiniMax H3 manual replacement accepts 1 to 10 points; each must satisfy `start_seconds <= time_seconds < end_seconds`.
   */
  points?: V1CharacterReplaceCreateBodyStylePointsItem[] | undefined;
  /**
   * Optional direction. Supported by kling-3.0, kling-4.0, minimax-h3. Maximum length in characters: `kling-3.0` 2,090 in replace mode and 2,500 in animate mode; `kling-4.0` 10,000; `minimax-h3` 2,000. Longer prompts are rejected with 422 before the project is created. For MiniMax H3 in replace mode, ignored and not saved when `selection_mode` is `point`; applies only to automatic person selection.
   */
  prompt?: string | undefined;
  /**
   * How to locate the subject in the source video. `auto` detects a person automatically. `point` uses your `points` to mark the subject and is supported by `wan-animate`, `minimax-h3`. `minimax-h3` subject `points` are `replace`-only; `animate` with `selection_mode` `point` returns 422, and with `auto` or no `selection_mode` the points are ignored. Defaults to `auto`.
   */
  selectionMode?: ("auto" | "point") | undefined;
};

/**
 * @internal
 * V1CharacterReplaceCreateBodyStyle without any key transformation, this is what
 * we expect to come in as network data
 */
export type External$V1CharacterReplaceCreateBodyStyle = {
  mode?: ("animate" | "replace") | undefined;
  points?: External$V1CharacterReplaceCreateBodyStylePointsItem[] | undefined;
  prompt?: string | undefined;
  selection_mode?: ("auto" | "point") | undefined;
};

/**
 * Takes network data, validates it, and transforms keys to match typescript object V1CharacterReplaceCreateBodyStyle
 */
const SchemaIn$V1CharacterReplaceCreateBodyStyle: z.ZodType<
  V1CharacterReplaceCreateBodyStyle, // output type of this zod object
  z.ZodTypeDef,
  unknown
> = z
  .object({
    mode: z.enum(["animate", "replace"]).optional(),
    points: z
      .array(Schemas$V1CharacterReplaceCreateBodyStylePointsItem.in)
      .optional(),
    prompt: z.string().optional(),
    selection_mode: z.enum(["auto", "point"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      mode: "mode",
      points: "points",
      prompt: "prompt",
      selection_mode: "selectionMode",
    });
  });

/**
 * @internal
 * Takes typescript data, validates it, and maps keys to match the expected external object External$V1CharacterReplaceCreateBodyStyle
 */
const SchemaOut$V1CharacterReplaceCreateBodyStyle: z.ZodType<
  External$V1CharacterReplaceCreateBodyStyle, // output type of this zod object
  z.ZodTypeDef,
  V1CharacterReplaceCreateBodyStyle // the object to be transformed
> = z
  .object({
    mode: z.enum(["animate", "replace"]).optional(),
    points: z
      .array(Schemas$V1CharacterReplaceCreateBodyStylePointsItem.out)
      .optional(),
    prompt: z.string().optional(),
    selectionMode: z.enum(["auto", "point"]).optional(),
  })
  .transform((obj) => {
    return zodTransform(obj, {
      mode: "mode",
      points: "points",
      prompt: "prompt",
      selectionMode: "selection_mode",
    });
  });

export const Schemas$V1CharacterReplaceCreateBodyStyle = {
  in: SchemaIn$V1CharacterReplaceCreateBodyStyle,
  out: SchemaOut$V1CharacterReplaceCreateBodyStyle,
};
