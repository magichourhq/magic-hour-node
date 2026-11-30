export {
  ApiError,
  ApiResponse,
  BinaryResponse,
  RequestOptions,
  UploadFile,
  isUploadFile,
} from "make-api-request-js";

export { Client, Client as default } from "magic-hour/client";
export { VideoProjectPollingTimeoutError } from "magic-hour/helpers/polling-timeout-error";
export type {
  GenerateOptions,
  VideoGenerateOptions,
} from "magic-hour/helpers/generate-type";
export { Environment } from "magic-hour/environment";
export * as resources from "magic-hour/resources";
export * as types from "magic-hour/types";
