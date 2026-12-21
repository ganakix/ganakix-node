/**
 * The HTTP call behind every method: the key in the Authorization header,
 * JSON in and out, and a GanakixError for any reply that is not a success.
 * No retry, no cache, no dependency: the platform's own fetch, which a caller
 * may replace (a test, a proxy, an older runtime).
 */
export const DEFAULT_BASE_URL = "https://api.ganakix.com/v1";
export const VERSION = "0.1.1";

export type QueryValue = string | number | boolean | undefined;

/** The success reply: the API's own envelope, as sent. */
export interface Envelope {
  success: boolean;
  version: string;
  request_id: string;
  timestamp: string;
  data: unknown;
  [field: string]: unknown;
}

export interface CallOptions {
  /** Sent as `x-request-id`, to find the call in support. */
  requestId?: string;
  signal?: AbortSignal;
}

export type FetchLike = (url: string, init: { method: string; headers: Record<string, string>; body?: string; signal?: AbortSignal }) => Promise<{
  status: number;
  headers: { get(name: string): string | null };
  text(): Promise<string>;
}>;

export interface ClientOptions {
  /** Your API key, from the portal. Never logged by this client. */
  apiKey: string;
  baseUrl?: string;
  fetch?: FetchLike;
}

/** A reply that is not a success: the HTTP status, and the API's error code and message when it sent them. */
export class GanakixError extends Error {
  readonly status: number;
  readonly code: string | undefined;
  readonly requestId: string | undefined;
  readonly body: unknown;

  constructor(status: number, body: unknown, requestId: string | undefined) {
    const err = (body as { error?: { code?: string; message?: string } } | null)?.error;
    super(`${status}${err?.code ? ` ${err.code}` : ""}${err?.message ? `: ${err.message}` : ""}`);
    this.name = "GanakixError";
    this.status = status;
    this.code = err?.code;
    this.requestId = requestId;
    this.body = body;
  }
}

export function buildUrl(baseUrl: string, path: string, pathParams: Record<string, string> = {}, query: Record<string, QueryValue> = {}): string {
  const filled = path.replace(/\{(\w+)\}/g, (_, name: string) => {
    const v = pathParams[name];
    if (v === undefined || v === "") throw new TypeError(`missing path parameter ${name}`);
    return encodeURIComponent(v);
  });
  const qs = Object.entries(query)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join("&");
  return `${baseUrl.replace(/\/+$/, "")}${filled}${qs ? `?${qs}` : ""}`;
}
