import test from "node:test";
import assert from "node:assert/strict";
import { connectionLabel, possessionFromEvents } from "./analytics.mjs";

test("possession totals 100", () => assert.deepEqual(possessionFromEvents(62, 38), { home: 62, away: 38 }));
test("empty event stream is neutral", () => assert.deepEqual(possessionFromEvents(0, 0), { home: 50, away: 50 }));
test("connection states have readable labels", () => assert.equal(connectionLabel("connecting"), "Connecting…"));
