import { describe, expect, it } from "vitest";
import { formatDate } from "./utils";

describe("formatDate", () => {
  it("formats Chinese dates consistently for Traditional and Simplified Chinese", () => {
    expect(formatDate("2026-06-10", "zh-TW")).toBe("2026年6月10日");
    expect(formatDate("2026-06-10", "zh-CN")).toBe("2026年6月10日");
  });

  it("formats English dates for news reading surfaces", () => {
    expect(formatDate("2026-06-10", "en")).toBe("Jun 10, 2026");
  });

  it("returns the source value when an invalid date cannot be formatted", () => {
    expect(formatDate("not-a-date", "en")).toBe("not-a-date");
  });
});
