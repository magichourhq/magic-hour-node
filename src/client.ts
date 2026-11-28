import {
  AuthBearer,
  CoreClient,
  type CoreClientProps,
  ResourceClientOptions,
} from "make-api-request-js";

import { Environment } from "magic-hour/environment";
import { V1Client } from "magic-hour/resources/v1";

export interface ClientOptions extends ResourceClientOptions {
  baseUrl?: string;
  environment?: Environment;
  timeout?: number;
  lazyLoad?: boolean;
  token?: string;
  requestSource?: string;
}

const sourceHeader = "X-MagicHour-Source";

class MagicHourCoreClient extends CoreClient {
  constructor(
    props: CoreClientProps,
    private readonly source: string,
  ) {
    super(props);
  }

  override makeRequest<R>(cfg: Parameters<CoreClient["makeRequest"]>[0]) {
    const headerNames = [
      ...Object.keys(cfg.headers ?? {}),
      ...Object.keys(cfg.opts?.additionalHeaders ?? {}),
    ];
    if (
      !headerNames.some(
        (name) => name.toLowerCase() === sourceHeader.toLowerCase(),
      )
    ) {
      cfg = {
        ...cfg,
        headers: { ...cfg.headers, [sourceHeader]: this.source },
      };
    }
    return super.makeRequest<R>(cfg);
  }
}

export class Client {
  private _v1Lazy?: V1Client; // lazy-loading cache

  protected _client: CoreClient;
  protected _opts: ResourceClientOptions;

  constructor(opts?: ClientOptions) {
    this._client = new MagicHourCoreClient(
      {
        baseUrl: opts?.baseUrl ?? opts?.environment ?? Environment.Environment,
        timeout: opts?.timeout,
        auths: { bearerAuth: new AuthBearer(opts?.token) },
      },
      opts?.requestSource ?? "sdk-node",
    );
    this._opts = opts ?? {};

    if (this._opts.lazyLoad === false) {
      this.v1;
    }
  }

  get v1(): V1Client {
    return (
      this._v1Lazy ??
      (this._v1Lazy = new (require("./resources/v1").V1Client)(
        this._client,
        this._opts,
      ))
    );
  }
}
