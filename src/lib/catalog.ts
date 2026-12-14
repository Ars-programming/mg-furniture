import { CATEGORIES, type CategorySlug, type Product, type SortOption } from "./types";
import { matchesQuery } from "./search";

export type View = "all" | "new" | "bestsellers" | "sale";

export const VIEWS: { id: View; label: string }[] = [
  { id: "all", label: "All pieces" },
  { id: "new", label: "New arrivals" },
  { id: "bestsellers", label: "Bestsellers" },
  { id: "sale", label: "The Winter Edit" },
];

export const PRICE_RANGES = [
  { id: "under-1000", label: "Under $1,000", min: 0, max: 999 },
  { id: "1000-2500", label: "$1,000 – $2,500", min: 1000, max: 2500 },
  { id: "2500-5000", label: "$2,500 – $5,000", min: 2501, max: 5000 },
  { id: "over-5000", label: "Over $5,000", min: 5001, max: Number.POSITIVE_INFINITY },
] as const;

export type PriceRangeId = (typeof PRICE_RANGES)[number]["id"];

export const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
];

export interface CatalogFilters {
  category: CategorySlug | null;
  view: View;
  price: PriceRangeId | null;
  q: string;
  sort: SortOption;
}

const isCategory = (value: string | null): value is CategorySlug =>
  CATEGORIES.some((category) => category.slug === value);

/** Reads and validates filters from the URL, ignoring anything unknown. */
export function parseFilters(params: URLSearchParams): CatalogFilters {
  const category = params.get("category");
  const view = params.get("view");
  const price = params.get("price");
  const sort = params.get("sort");
  return {
    category: isCategory(category) ? category : null,
    view: VIEWS.some((v) => v.id === view) ? (view as View) : "all",
    price: PRICE_RANGES.some((range) => range.id === price) ? (price as PriceRangeId) : null,
    q: (params.get("q") ?? "").slice(0, 80),
    sort: SORT_OPTIONS.some((option) => option.id === sort) ? (sort as SortOption) : "featured",
  };
}

export function matchesView(product: Product, view: View): boolean {
  if (view === "new") return Boolean(product.isNew);
  if (view === "bestsellers") return Boolean(product.isBestseller);
  if (view === "sale") return product.compareAtPrice !== undefined;
  return true;
}

export function matchesPrice(product: Product, price: PriceRangeId | null): boolean {
  if (!price) return true;
  const range = PRICE_RANGES.find((r) => r.id === price)!;
  return product.price >= range.min && product.price <= range.max;
}

export function filterProducts(products: Product[], filters: CatalogFilters, ignore?: keyof CatalogFilters): Product[] {
  return products.filter(
    (product) =>
      (ignore === "category" || !filters.category || product.category === filters.category) &&
      (ignore === "view" || matchesView(product, filters.view)) &&
      (ignore === "price" || matchesPrice(product, filters.price)) &&
      (ignore === "q" || matchesQuery(product, filters.q)),
  );
}

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const list = [...products];
  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "name":
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
      return list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    default:
      // "Featured" keeps the curated order of the catalogue.
      return list;
  }
}
