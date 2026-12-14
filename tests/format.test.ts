import { describe, expect, it } from "vitest";
import { formatDimensions, formatPrice } from "@/lib/format";

describe("formatting", () => {
  it("formats whole-dollar USD prices", () => {
    expect(formatPrice(4890)).toBe("$4,890");
    expect(formatPrice(690)).toBe("$690");
  });

  it("formats dimensions", () => {
    expect(formatDimensions({ width: 228, depth: 98, height: 78 })).toBe("W 228 × D 98 × H 78 cm");
  });
});
