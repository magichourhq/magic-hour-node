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
