import { describe, expect, it } from "vitest";
import {
  FINDGETFAST_BRAND_NAME,
  FINDGETFAST_BRAND_NAME_EN,
  FINDGETFAST_PRACTICE_NOTICE,
} from "../client/src/lib/findGetFast";

describe("FindGetFast labor brand", () => {
  it("keeps the approved brand names stable", () => {
    expect(FINDGETFAST_BRAND_NAME).toBe("搵得迅勞務");
    expect(FINDGETFAST_BRAND_NAME_EN).toBe("FindGetFast");
  });

  it("identifies practice frameworks as non-testimonial examples", () => {
    expect(FINDGETFAST_PRACTICE_NOTICE).toContain("不代表特定客戶見證");
  });
});
