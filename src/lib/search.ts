import { CATEGORIES, type Product } from "./types";

/** Case-insensitive match on every whitespace-separated term. */
export function matchesQuery(product: Product, query: string): boolean {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const category = CATEGORIES.find((c) => c.slug === product.category)?.label ?? "";
  const haystack = [
    product.name,
    product.tagline,
    product.description,
    category,
    product.designer,
    ...product.tags,
    ...product.materials,
    ...product.colors.map((color) => color.name),
  ]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => haystack.includes(term));
}
