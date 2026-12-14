import { img, p } from "./images";
import type { CategorySlug, CollectionSlug } from "@/lib/types";

export interface Collection {
  slug: CollectionSlug;
  title: string;
  kicker: string;
  description: string;
  image: string;
  href: string;
}

export const collections: Collection[] = [
  {
    slug: "living",
    title: "The Living Room",
    kicker: "Collection 01",
    description: "Deep sofas, sculpted lounge chairs and tables in solid timber, made for long evenings.",
    image: img.pendantLounge,
    href: "/shop?category=sofas",
  },
  {
    slug: "dining",
    title: "The Dining Room",
    kicker: "Collection 02",
    description: "Tables built to gather around, and chairs that make you stay a little longer.",
    image: img.diningScene,
    href: "/shop?category=dining-tables",
  },
  {
    slug: "bedroom",
    title: "The Bedroom",
    kicker: "Collection 03",
    description: "Calm, low silhouettes and soft upholstery for the quietest room in the house.",
    image: img.bedroomBlue,
    href: "/shop?category=beds",
  },
  {
    slug: "storage",
    title: "Storage & Shelving",
    kicker: "Collection 04",
    description: "Architectural storage in oak, walnut and cherry, planned around the way you live.",
    image: img.stairShelves,
    href: "/shop?category=shelving",
  },
];

/** Imagery used for category tiles in the shop header. */
export const categoryImages: Record<CategorySlug, string> = {
  sofas: p.sofaForest,
  armchairs: p.chairChestnut,
  "coffee-tables": p.tableStacked,
  "dining-tables": p.diningWalnut,
  "dining-chairs": p.dchairBentwood,
  beds: p.bedTufted,
  wardrobes: p.wardChalk,
  sideboards: p.sbSlatted,
  shelving: p.shelfGrid,
};

export interface InspirationStory {
  title: string;
  location: string;
  image: string;
  excerpt: string;
}

export const inspiration: InspirationStory[] = [
  {
    title: "A House of Quiet Light",
    location: "Lisbon, Portugal",
    image: img.minimalRoom,
    excerpt: "Limewashed walls and a single Lowe sofa in a nineteenth-century apartment.",
  },
  {
    title: "Stairs as Sculpture",
    location: "Copenhagen, Denmark",
    image: img.stairs,
    excerpt: "An architect's townhouse where every surface is pared back to plaster and oak.",
  },
  {
    title: "The Long Table",
    location: "Lake Como, Italy",
    image: img.lightLounge,
    excerpt: "A summer house built around Varro, a table that seats twelve for Sunday lunch.",
  },
  {
    title: "Rooms That Open Outward",
    location: "Montecito, California",
    image: img.terraceLiving,
    excerpt: "Glass walls, linen upholstery and a garden that walks straight into the lounge.",
  },
  {
    title: "Evening Tones",
    location: "Paris, France",
    image: img.quietCorner,
    excerpt: "A dark, enveloping salon where Noir and Monolith set the mood after sunset.",
  },
];
