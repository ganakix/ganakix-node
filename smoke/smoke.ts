/**
 * Live smoke test: one `/birth-chart` call. Needs GANAKIX_API_KEY;
 * GANAKIX_BASE_URL is optional. Never prints the key.
 *
 *   node --experimental-strip-types --no-warnings smoke/smoke.ts
 */
import { GanakixClient, GanakixError } from "../src/index.ts";

/** A made-up chart, not a real person's birth details. */
const CHART = {
  datetime_utc: "1992-08-14T09:30:00Z",
  latitude: 40.7128,
  longitude: -74.006,
  timezone: "America/New_York",
};

async function main(): Promise<number> {
  const apiKey = process.env.GANAKIX_API_KEY ?? "";
  if (!apiKey) {
    console.error("Set GANAKIX_API_KEY (and GANAKIX_BASE_URL for another server).");
    return 2;
  }
  const baseUrl = process.env.GANAKIX_BASE_URL;
  const ganakix = new GanakixClient(baseUrl ? { apiKey, baseUrl } : { apiKey });
  try {
    const reply = await ganakix.birthChart(CHART);
    if (reply.success !== true || reply.data == null) {
      console.log("failed: the reply has no data");
      return 1;
    }
    const fields = typeof reply.data === "object" ? Object.keys(reply.data as object).length : 0;
    console.log(`ok: request_id=${reply.request_id} version=${reply.version} data fields=${fields}`);
    return 0;
  } catch (e) {
    if (e instanceof GanakixError) {
      console.log(`failed: status=${e.status} code=${e.code} request_id=${e.requestId}`);
    } else {
      console.log(`failed: ${e instanceof Error ? e.message : String(e)}`);
    }
    return 1;
  }
}

process.exitCode = await main();
