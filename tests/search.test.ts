import { describe, expect, it } from "vitest";
import { getProduct } from "@/data/products";
import { matchesQuery } from "@/lib/search";

const arden = getProduct("arden-three-seat-sofa")!;

describe("matchesQuery", () => {
  it("matches everything for an empty query", () => {
    expect(matchesQuery(arden, "   ")).toBe(true);
  });

  it("matches name, category, materials, finishes and tags, ignoring case", () => {
    expect(matchesQuery(arden, "ARDEN")).toBe(true);
    expect(matchesQuery(arden, "sofas")).toBe(true);
    expect(matchesQuery(arden, "feather-down")).toBe(true);
    expect(matchesQuery(arden, "cognac")).toBe(true);
    expect(matchesQuery(arden, "three-seat")).toBe(true);
  });

  it("requires every term to match", () => {
    expect(matchesQuery(arden, "velvet walnut")).toBe(true);
    expect(matchesQuery(arden, "velvet marble")).toBe(false);
  });
});
