import { describe, expect, it } from "vitest";
import { normalizeNewsletterEmail } from "./db";

describe("newsletter subscription", () => {
  it("normalizes subscriber email addresses before storage", () => {
    expect(normalizeNewsletterEmail("  Reader@Example.COM ")).toBe("reader@example.com");
  });

  it("preserves plus-addressing while normalizing case and whitespace", () => {
    expect(normalizeNewsletterEmail(" Reports+HK@Example.com ")).toBe("reports+hk@example.com");
  });
});
