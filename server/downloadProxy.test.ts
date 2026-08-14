import { describe, expect, it } from "vitest";
import { generateReportToken, verifyReportToken } from "./downloadProxy";

describe("downloadProxy cryptographic token", () => {
  it("generates and verifies a valid report token", () => {
    const token = generateReportToken("ceo@enterprise.hk");
    expect(token).toBeTruthy();
    expect(verifyReportToken(token)).toBe(true);
  });

  it("rejects forged or tampered tokens", () => {
    const token = generateReportToken("ceo@enterprise.hk");
    const tampered = token.slice(0, -5) + "abcde";
    expect(verifyReportToken(tampered)).toBe(false);
  });

  it("rejects empty or malformed tokens", () => {
    expect(verifyReportToken("")).toBe(false);
    expect(verifyReportToken("malformed-token")).toBe(false);
  });
});
