/**
 * Validates the opt-in `maxWaitSeconds` polling deadline.
 *
 * Video `generate()` helpers call this before any upload or project creation so
 * an invalid value fails before paid work starts. `checkResult` calls it too.
 *
 * @throws TypeError when the value is defined and not a number
 * @throws RangeError when the value is not a finite number greater than 0
 */
export function validateMaxWaitSeconds(value: unknown): void {
  if (value === undefined) return;
  if (typeof value !== "number") {
    throw new TypeError(
      `maxWaitSeconds must be a number, received ${typeof value}`,
    );
  }
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(
      `maxWaitSeconds must be a finite number greater than 0, received ${value}`,
    );
  }
}
