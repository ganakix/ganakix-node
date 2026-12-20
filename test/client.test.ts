/** The client against a mock fetch: no network, no key. `npm test`. */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { GanakixClient, GanakixError, type FetchLike } from "../src/index.ts";

type Seen = { url: string; method: string; headers: Record<string, string>; body?: string };

function mock(status: number, reply: unknown, seen: Seen[]): FetchLike {
  return async (url, init) => {
    seen.push({ url, method: init.method, headers: init.headers, body: init.body });
    return { status, headers: { get: (n: string) => (n === "x-request-id" ? "req-1" : null) }, text: async () => JSON.stringify(reply) };
  };
}

const KEY = "test-key-not-real";

describe("GanakixClient", () => {
  it("posts the body as JSON with the key, and returns the envelope", async () => {
    const seen: Seen[] = [];
    const envelope = { success: true, version: "1", request_id: "r", timestamp: "t", data: { tithi: "made-up" } };
    const c = new GanakixClient({ apiKey: KEY, baseUrl: "https://mock.invalid/v1/", fetch: mock(200, envelope, seen) });
    const reply = await c.panchanga({ datetime_utc: "2000-01-01T00:00:00Z" }, { requestId: "abc" });
    assert.deepEqual(reply, envelope);
    assert.equal(seen[0].url, "https://mock.invalid/v1/panchanga");
    assert.equal(seen[0].method, "POST");
    assert.equal(seen[0].headers.authorization, `Bearer ${KEY}`);
    assert.equal(seen[0].headers["content-type"], "application/json");
    assert.equal(seen[0].headers["x-request-id"], "abc");
    assert.deepEqual(JSON.parse(seen[0].body!), { datetime_utc: "2000-01-01T00:00:00Z" });
  });

  it("fills path parameters and leaves out unset query values", async () => {
    const seen: Seen[] = [];
    const c = new GanakixClient({ apiKey: KEY, baseUrl: "https://mock.invalid/v1", fetch: mock(200, { success: true }, seen) });
    await c.tarotCardsCardId({ card_id: "major 00/fool", lang: undefined });
    await c.locationSearch({ q: "made-up town", limit: 3 });
    assert.equal(seen[0].url, "https://mock.invalid/v1/tarot/cards/major%2000%2Ffool");
    assert.equal(seen[0].method, "GET");
    assert.equal(seen[0].body, undefined);
    assert.equal(seen[1].url, "https://mock.invalid/v1/location/search?q=made-up%20town&limit=3");
  });

  it("raises GanakixError with the API's code and the request id", async () => {
    const seen: Seen[] = [];
    const c = new GanakixClient({ apiKey: KEY, fetch: mock(422, { error: { code: "INVALID_DATE", message: "bad date" } }, seen) });
    await assert.rejects(c.birthChart({}), (e: unknown) => {
      assert.ok(e instanceof GanakixError);
      assert.equal(e.status, 422);
      assert.equal(e.code, "INVALID_DATE");
      assert.equal(e.requestId, "req-1");
      assert.ok(!e.message.includes(KEY));
      return true;
    });
    assert.ok(seen[0].url.startsWith("https://api.ganakix.com/v1/birth-chart"));
  });

  it("needs a key", () => {
    assert.throws(() => new GanakixClient({ apiKey: "" }), /apiKey/);
  });
});
