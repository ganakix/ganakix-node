# ganakix (TypeScript)

A thin client for the Ganakix astrology API: one method per route, no
dependencies. It uses the runtime's own `fetch`.

> Preview release, version 0.1.0.

## Quickstart

```ts
import { GanakixClient, GanakixError } from "ganakix";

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

## Develop

```sh
npm test            # the mock test
npm run typecheck
npm run build       # dist/, for publishing
```
