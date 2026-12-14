import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { filterProducts, parseFilters, sortProducts, type CatalogFilters } from "@/lib/catalog";

const base: CatalogFilters = { category: null, view: "all", price: null, q: "", sort: "featured" };

describe("parseFilters", () => {
  it("reads valid parameters", () => {
    const filters = parseFilters(new URLSearchParams("category=beds&view=sale&price=over-5000&sort=price-asc&q=oak"));
    expect(filters).toEqual({ category: "beds", view: "sale", price: "over-5000", sort: "price-asc", q: "oak" });
  });

  it("falls back to defaults for unknown values", () => {
    const filters = parseFilters(new URLSearchParams("category=lamps&view=everything&price=cheap&sort=random"));
    expect(filters).toEqual(base);
  });
});

describe("filterProducts", () => {
  it("returns the whole catalogue with no filters", () => {
    expect(filterProducts(products, base)).toHaveLength(products.length);
  });

  it("filters by category", () => {
    const result = filterProducts(products, { ...base, category: "sofas" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === "sofas")).toBe(true);
  });

  it("filters the sale, new and bestseller edits", () => {
    expect(filterProducts(products, { ...base, view: "sale" }).every((p) => p.compareAtPrice !== undefined)).toBe(true);
    expect(filterProducts(products, { ...base, view: "new" }).every((p) => p.isNew)).toBe(true);
    expect(filterProducts(products, { ...base, view: "bestsellers" }).every((p) => p.isBestseller)).toBe(true);
  });

  it("filters by price range, inclusive of its bounds", () => {
    const result = filterProducts(products, { ...base, price: "1000-2500" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.price >= 1000 && p.price <= 2500)).toBe(true);
  });

  it("combines filters", () => {
    const result = filterProducts(products, { ...base, category: "sideboards", view: "sale" });
    expect(result.map((p) => p.slug)).toEqual(["oslo-sideboard"]);
  });

  it("can ignore one filter to compute facet counts", () => {
    const filters = { ...base, category: "beds" as const };
    expect(filterProducts(products, filters, "category")).toHaveLength(products.length);
  });
});

describe("sortProducts", () => {
  it("sorts by price in both directions", () => {
    const asc = sortProducts(products, "price-asc").map((p) => p.price);
    const desc = sortProducts(products, "price-desc").map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
  });

  it("sorts by name", () => {
    const names = sortProducts(products, "name").map((p) => p.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it("puts new arrivals first when sorting by newest", () => {
    const sorted = sortProducts(products, "newest");
    const firstOld = sorted.findIndex((p) => !p.isNew);
    expect(sorted.slice(firstOld).some((p) => p.isNew)).toBe(false);
  });

  it("keeps the curated order for featured and does not mutate the input", () => {
    const copy = [...products];
    expect(sortProducts(products, "featured")).toEqual(products);
    sortProducts(products, "price-asc");
    expect(products).toEqual(copy);
  });
});
