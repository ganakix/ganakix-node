import { buildUrl, DEFAULT_BASE_URL, GanakixError, VERSION, type CallOptions, type ClientOptions, type Envelope, type FetchLike, type QueryValue } from "./core.ts";
import { Operations } from "./operations.ts";

export { DEFAULT_BASE_URL, GanakixError, VERSION };
export type { CallOptions, ClientOptions, Envelope, FetchLike, QueryValue };

/**
 * The Ganakix API client: one method per route (see operations.ts).
 *
 *   const ganakix = new GanakixClient({ apiKey: process.env.GANAKIX_API_KEY! });
 *   const reply = await ganakix.panchanga({ datetime_utc: "...", latitude: 0, longitude: 0 });
 */
export class GanakixClient extends Operations {
  readonly #apiKey: string;
  readonly #baseUrl: string;
  readonly #fetch: FetchLike;

  constructor(options: ClientOptions) {
    super();
    if (!options?.apiKey) throw new TypeError("apiKey is required");
    this.#apiKey = options.apiKey;
    this.#baseUrl = options.baseUrl ?? DEFAULT_BASE_URL;
    const f = options.fetch ?? (globalThis.fetch as unknown as FetchLike | undefined);
    if (!f) throw new TypeError("no fetch: pass options.fetch");
    this.#fetch = f;
  }

  protected async call(
    method: string,
    path: string,
    parts: { path?: Record<string, string>; query?: Record<string, QueryValue>; body?: unknown },
    options: CallOptions = {},
  ): Promise<Envelope> {
    const headers: Record<string, string> = {
      authorization: `Bearer ${this.#apiKey}`,
      accept: "application/json",
      "user-agent": `ganakix-typescript/${VERSION}`,
    };
    if (parts.body !== undefined) headers["content-type"] = "application/json";
    if (options.requestId) headers["x-request-id"] = options.requestId;
    const res = await this.#fetch(buildUrl(this.#baseUrl, path, parts.path, parts.query), {
      method,
      headers,
      body: parts.body === undefined ? undefined : JSON.stringify(parts.body),
      signal: options.signal,
    });
    const text = await res.text();
    let body: unknown = null;
    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      body = text;
    }
    if (res.status < 200 || res.status > 299) throw new GanakixError(res.status, body, res.headers.get("x-request-id") ?? undefined);
    return body as Envelope;
  }
}
