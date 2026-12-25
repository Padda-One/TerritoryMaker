import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveSegment } from "../src/components/SegmentRouter.ts";

const A = { lat: 48.85, lng: 2.35, label: "A", segmentMode: "route" as const };
const B = { lat: 48.86, lng: 2.36, label: "B", segmentMode: "route" as const };

afterEach(() => vi.unstubAllGlobals());

describe("resolveSegment (OpenRouteService)", () => {
  it("appelle un hôte autorisé par la CSP et rend le tracé", async () => {
    const fetchMock = vi.fn(async (_url: string) =>
      Response.json({ features: [{ geometry: { coordinates: [[2.35, 48.85], [2.36, 48.86]] } }] }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const segment = await resolveSegment(A, B, "WALKING", "cle-de-test");

    const url = new URL(fetchMock.mock.calls[0]![0]);
    expect(url.pathname).toBe("/openrouteservice/v2/directions/foot-walking/geojson");
    const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
    const connectSrc = /connect-src ([^;\n]+)/.exec(headers)![1]!.split(/\s+/);
    expect(connectSrc).toContain(url.origin);
    expect(segment.path).toEqual([{ lat: 48.85, lng: 2.35 }, { lat: 48.86, lng: 2.36 }]);
  });
});
