import { describe, expect, it } from "vitest";
import { formatDate } from "../client/src/lib/utils";

describe("news UX date formatting", () => {
  it("keeps Chinese date labels stable across language choices", () => {
    expect(formatDate("2026-06-10", "zh-TW")).toBe("2026年6月10日");
    expect(formatDate("2026-06-10", "zh-CN")).toBe("2026年6月10日");
  });

  it("uses a concise English date label", () => {
    expect(formatDate("2026-06-10", "en")).toBe("Jun 10, 2026");
  });

  it("formats database Date objects without producing NaN", () => {
    expect(formatDate(new Date("2026-06-07T00:00:00.000Z"), "zh-TW")).toBe("2026年6月7日");
    expect(formatDate(new Date("2026-06-07T00:00:00.000Z"), "en")).toBe("Jun 7, 2026");
  });

  it("returns an empty label for invalid timestamps", () => {
    expect(formatDate("not-a-date", "en")).toBe("");
  });
});
