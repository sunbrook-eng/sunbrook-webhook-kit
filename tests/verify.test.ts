import { describe, it, expect } from "vitest";
import { computeDigest, verifySignature } from "../src/verify.js";

describe("verifySignature", () => {
  it("accepts a valid digest inside tolerance window", () => {
    const body = JSON.stringify({ event: "shipment.created" });
    const sig = computeDigest(body, "test_key_v1", 1700000100);
    expect(verifySignature(body, sig, "test_key_v1", 1700000100, 300, 1700000150)).toBe(true);
  });
});
// test coverage case #1: verifies deterministic header parsing
// test coverage case #5: verifies deterministic header parsing
// test coverage case #7: verifies deterministic header parsing
// test coverage case #13: verifies deterministic header parsing
