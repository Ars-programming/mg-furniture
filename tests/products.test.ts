import { describe, expect, it } from "vitest";
import { getRelatedProducts, products } from "@/data/products";
import { CATEGORIES } from "@/lib/types";

describe("product catalogue", () => {
  it("has at least 30 products covering every category", () => {
    expect(products.length).toBeGreaterThanOrEqual(30);
    for (const category of CATEGORIES) {
      expect(products.some((p) => p.category === category.slug)).toBe(true);
    }
  });

  it("uses unique ids, slugs and names", () => {
    for (const key of ["id", "slug", "name"] as const) {
      expect(new Set(products.map((p) => p[key])).size).toBe(products.length);
    }
  });

  it("gives every product a price, description, tags, specs, at least one finish and imagery", () => {
    for (const p of products) {
      expect(p.price).toBeGreaterThan(0);
      expect(p.description.length).toBeGreaterThan(80);
      expect(p.tags.length).toBeGreaterThan(0);
      expect(p.specs.length).toBeGreaterThan(2);
      expect(p.colors.length).toBeGreaterThan(0);
      expect(p.gallery.length).toBeGreaterThan(0);
      if (p.compareAtPrice !== undefined) expect(p.compareAtPrice).toBeGreaterThan(p.price);
    }
  });

  it("gives each finish of a product its own lead image", () => {
    for (const p of products) {
      expect(new Set(p.colors.map((c) => c.image)).size).toBe(p.colors.length);
      expect(new Set(p.colors.map((c) => c.id)).size).toBe(p.colors.length);
    }
  });

  it("only uses images from the Unsplash CDN", () => {
    const images = products.flatMap((p) => [...p.colors.map((c) => c.image), ...p.gallery]);
    expect(images.every((src) => src.startsWith("https://images.unsplash.com/photo-"))).toBe(true);
  });

  it("suggests related products without the product itself", () => {
    const product = products[0];
    const related = getRelatedProducts(product);
    expect(related).toHaveLength(4);
    expect(related.some((p) => p.id === product.id)).toBe(false);
  });
});
