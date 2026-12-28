# @ganakix/sdk (TypeScript)

A thin client for the Ganakix astrology API: one method per route, no
dependencies. It uses the runtime's own `fetch`.

> Preview release, version 0.1.2.

Get a free API key at https://ganakix.com. API reference: https://ganakix.com/docs/reference

## Install

From npm ([@ganakix/sdk](https://www.npmjs.com/package/@ganakix/sdk)):

```sh
npm install @ganakix/sdk
```

pnpm, Yarn and Bun work the same way: `pnpm add @ganakix/sdk`, `yarn add @ganakix/sdk`, `bun add @ganakix/sdk`.

Or from GitHub, where npm builds it as it installs (TypeScript to `dist/`):

```sh
npm install github:ganakix/ganakix-node
```

## Quickstart

```ts
import { GanakixClient, GanakixError } from "@ganakix/sdk";

const ganakix = new GanakixClient({ apiKey: process.env.GANAKIX_API_KEY! });

try {
  const reply = await ganakix.panchanga({
    datetime_utc: "2024-06-15T04:00:00Z",
    latitude: 51.5074,
    longitude: -0.1278,
    timezone: "Europe/London",
  });
  console.log(reply.data);
} catch (e) {
  if (e instanceof GanakixError) console.error(e.status, e.code, e.requestId);
  else throw e;
}
```

Each method takes the request body the API reference describes (POST routes)
or its query and path parameters (GET routes), plus optional
`{ requestId, signal }`. It returns the API's reply as sent:
`{ success, version, request_id, timestamp, data }`.

- `baseUrl`: defaults to `https://api.ganakix.com/v1`.
- `fetch`: your own fetch, for tests, proxies or older runtimes.

Any reply outside 2xx throws `GanakixError` with `status`, `code` (the API's
error code, such as `INVALID_DATE`), `requestId` and the parsed `body`.

## Live smoke test

One live `/birth-chart` call with a made-up chart, to check a key and a server. It needs `GANAKIX_API_KEY`; `GANAKIX_BASE_URL` is optional (the default is `https://api.ganakix.com/v1`). It prints the request id and exits 0 on success, 1 on an error reply, 2 without a key. It never prints the key.

```sh
GANAKIX_API_KEY=... node --experimental-strip-types --no-warnings smoke/smoke.ts
```

## Develop

```sh
npm test            # the mock test
npm run typecheck
npm run build       # dist/, for publishing
```
