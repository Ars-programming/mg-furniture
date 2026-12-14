export const CATEGORIES = [
  { slug: "sofas", label: "Sofas" },
  { slug: "armchairs", label: "Armchairs" },
  { slug: "coffee-tables", label: "Coffee Tables" },
  { slug: "dining-tables", label: "Dining Tables" },
  { slug: "dining-chairs", label: "Dining Chairs" },
  { slug: "beds", label: "Beds" },
  { slug: "wardrobes", label: "Wardrobes" },
  { slug: "sideboards", label: "Sideboards" },
  { slug: "shelving", label: "Shelving" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export type CollectionSlug = "living" | "dining" | "bedroom" | "storage";

export interface ProductColor {
  /** Stable id used in the cart and URL. */
  id: string;
  name: string;
  /** Swatch colour shown in the selector. */
  hex: string;
  /** Lead image for this finish. Shown first in the gallery when selected. */
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  collection: CollectionSlug;
  price: number;
  /** Original price when the piece is on sale. */
  compareAtPrice?: number;
  tagline: string;
  description: string;
  colors: ProductColor[];
  /** Additional imagery shared by every finish: details and room scenes. */
  gallery: string[];
  dimensions: {
    width: number;
    depth: number;
    height: number;
    seatHeight?: number;
  };
  materials: string[];
  specs: ProductSpec[];
  tags: string[];
  designer: string;
  leadTime: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

export interface CartItem {
  /** productId + colorId */
  key: string;
  productId: string;
  slug: string;
  name: string;
  colorId: string;
  colorName: string;
  image: string;
  price: number;
  quantity: number;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest" | "name";
