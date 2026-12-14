"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "@/data/products";
import { CATEGORIES } from "@/lib/types";
import { PRICE_RANGES, SORT_OPTIONS, VIEWS, filterProducts, parseFilters, sortProducts, type CatalogFilters } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { ProductCard } from "@/components/product/ProductCard";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { FilterPanel } from "./FilterPanel";
import { GridToggle, type GridDensity } from "./GridToggle";

const headings: Record<string, { title: string; intro: string }> = {
  all: {
    title: "The Collection",
    intro: "Thirty-eight pieces of furniture, each designed in our Milan studio and made to order by hand.",
  },
  new: { title: "New Arrivals", intro: "The newest silhouettes and finishes from the workshop, for the season ahead." },
  bestsellers: { title: "Bestsellers", intro: "The pieces our clients return to, season after season." },
  sale: {
    title: "The Winter Edit",
    intro: "A considered selection of pieces at up to 20% off, for a limited time only.",
  },
};

const gridClass: Record<GridDensity, string> = {
  2: "grid-cols-1 xs:grid-cols-2 lg:grid-cols-2",
  3: "grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

const gridSizes: Record<GridDensity, string> = {
  2: "(min-width: 1024px) 36vw, (min-width: 400px) 48vw, 100vw",
  3: "(min-width: 1024px) 24vw, 48vw",
  4: "(min-width: 1280px) 18vw, (min-width: 1024px) 24vw, 48vw",
};

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [density, setDensity] = useState<GridDensity>(3);

  const filters = useMemo(() => parseFilters(new URLSearchParams(searchParams.toString())), [searchParams]);
  const results = useMemo(() => sortProducts(filterProducts(products, filters), filters.sort), [filters]);

  const update = useCallback(
    (patch: Partial<Record<keyof CatalogFilters, string | null>>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (value === null || value === "" || (key === "sort" && value === "featured")) next.delete(key);
        else next.set(key, value);
      }
      const query = next.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const clearAll = () => router.replace(pathname, { scroll: false });

  const heading = filters.category
    ? {
        title: CATEGORIES.find((c) => c.slug === filters.category)!.label,
        intro: headings[filters.view].intro,
      }
    : headings[filters.view];

  const chips = [
    filters.category && {
      key: "category",
      label: CATEGORIES.find((c) => c.slug === filters.category)!.label,
      clear: () => update({ category: null }),
    },
    filters.view !== "all" && {
      key: "view",
      label: VIEWS.find((v) => v.id === filters.view)!.label,
      clear: () => update({ view: null }),
    },
    filters.price && {
      key: "price",
      label: PRICE_RANGES.find((r) => r.id === filters.price)!.label,
      clear: () => update({ price: null }),
    },
    filters.q && { key: "q", label: `“${filters.q}”`, clear: () => update({ q: null }) },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  return (
    <>
      {/* Page header */}
      <header className="container-luxe pt-14 pb-10 sm:pt-20 lg:pt-24 lg:pb-14">
        <p className="eyebrow mb-5 text-walnut">
          {filters.category && filters.view !== "all" ? VIEWS.find((v) => v.id === filters.view)!.label : "Shop"}
        </p>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h1
              key={heading.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="display text-[3.2rem] sm:text-7xl lg:col-span-7 lg:text-[6.5rem]"
            >
              {heading.title}
            </motion.h1>
          </AnimatePresence>
          <p className="max-w-md text-[0.95rem] leading-relaxed text-espresso/70 lg:col-span-4 lg:col-start-9 lg:pb-3">
            {heading.intro}
          </p>
        </div>

        {/* Category quick links */}
        <nav aria-label="Categories" className="scrollbar-none -mx-5 mt-10 overflow-x-auto px-5 md:mx-0 md:px-0">
          <ul className="flex gap-x-7 border-b border-line text-[0.72rem] font-semibold tracking-[0.16em] whitespace-nowrap uppercase">
            {[{ slug: null, label: "All" }, ...CATEGORIES].map((category) => {
              const active = filters.category === category.slug;
              return (
                <li key={category.label}>
                  <button
                    type="button"
                    onClick={() => update({ category: category.slug })}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block py-4 transition-colors",
                      active ? "text-espresso" : "text-espresso/50 hover:text-espresso",
                    )}
                  >
                    {category.label}
                    {active && (
                      <motion.span layoutId="category-underline" className="absolute inset-x-0 -bottom-px h-px bg-espresso" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <div className="container-luxe pb-24 lg:pb-36">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Desktop filters */}
          <aside className="hidden lg:col-span-3 lg:block xl:col-span-2" aria-label="Filters">
            <div className="sticky top-[100px] max-h-[calc(100dvh-120px)] overflow-y-auto pr-2 pb-8">
              <FilterPanel filters={filters} update={update} />
              {chips.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="link-underline mt-8 text-[0.68rem] font-semibold tracking-[0.18em] uppercase"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          <div className="lg:col-span-9 xl:col-span-10">
            {/* Toolbar */}
            <div className="sticky top-16 z-20 -mx-5 flex items-center justify-between gap-3 border-b border-line bg-ivory/95 px-5 py-3 backdrop-blur-md md:-mx-10 md:px-10 lg:static lg:mx-0 lg:border-b-0 lg:bg-transparent lg:px-0 lg:pt-0 lg:pb-6 lg:backdrop-blur-none">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="flex items-center gap-2 border border-line-strong px-4 py-2.5 text-[0.66rem] font-semibold tracking-[0.18em] uppercase lg:hidden"
                  aria-haspopup="dialog"
                  aria-label={chips.length > 0 ? `Filters, ${chips.length} active` : "Filters"}
                >
                  <SlidersHorizontal className="size-3.5" strokeWidth={1.5} />
                  <span className="hidden xs:inline">Filters</span>
                  {chips.length > 0 && (
                    <span className="grid size-4 place-items-center rounded-full bg-espresso text-[0.55rem] text-ivory">
                      {chips.length}
                    </span>
                  )}
                </button>
                <p className="hidden text-xs text-espresso/60 sm:block lg:text-sm" role="status" aria-live="polite">
                  {results.length} {results.length === 1 ? "piece" : "pieces"}
                </p>
              </div>
              <div className="flex items-center gap-3 sm:gap-6">
                <label className="flex items-center gap-2 text-xs">
                  <span className="hidden text-espresso/60 md:inline">Sort by</span>
                  <span className="relative">
                    <select
                      value={filters.sort}
                      onChange={(event) => update({ sort: event.target.value })}
                      className="cursor-pointer appearance-none border-b border-line-strong bg-transparent py-2 pr-6 text-xs font-medium outline-none focus-visible:border-espresso"
                      aria-label="Sort products"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-[0.6rem]" aria-hidden>
                      ▼
                    </span>
                  </span>
                </label>
                <GridToggle value={density} onChange={setDensity} />
              </div>
            </div>

            {/* Active filters */}
            {chips.length > 0 && (
              <ul className="mt-4 flex flex-wrap items-center gap-2 lg:mt-0 lg:mb-6" aria-label="Active filters">
                {chips.map((chip) => (
                  <li key={chip.key}>
                    <button
                      type="button"
                      onClick={chip.clear}
                      className="flex items-center gap-2 bg-sand px-3 py-1.5 text-xs transition-colors hover:bg-espresso hover:text-ivory"
                      aria-label={`Remove filter ${chip.label}`}
                    >
                      {chip.label}
                      <X className="size-3" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={clearAll} className="link-underline ml-2 text-xs text-espresso/60">
                    Clear all
                  </button>
                </li>
              </ul>
            )}

            <p className="mt-4 text-xs text-espresso/60 sm:hidden" aria-hidden>
              {results.length} {results.length === 1 ? "piece" : "pieces"}
            </p>

            {/* Results */}
            {results.length === 0 ? (
              <div className="flex flex-col items-center border border-line px-6 py-24 text-center">
                <p className="eyebrow mb-4 text-taupe">No results</p>
                <h2 className="display text-4xl">Nothing quite matches</h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-espresso/65">
                  Try removing a filter or searching for a material, such as walnut, linen or leather.
                </p>
                <Button variant="outline" className="mt-8" onClick={clearAll}>
                  Clear all filters
                </Button>
              </div>
            ) : (
              <motion.ul
                layout
                className={cn("mt-6 grid gap-x-4 gap-y-12 sm:gap-x-6 lg:mt-0 lg:gap-x-8 lg:gap-y-16", gridClass[density])}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {results.map((product, i) => (
                    <motion.li
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.6, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] },
                      }}
                      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
                    >
                      <ProductCard product={product} sizes={gridSizes[density]} preload={i < 2} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filters */}
      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Filters"
        side="left"
        footer={
          <div className="grid grid-cols-2 gap-3 p-5 sm:px-8">
            <Button variant="outline" onClick={clearAll} disabled={chips.length === 0}>
              Clear
            </Button>
            <Button onClick={() => setFiltersOpen(false)}>
              Show {results.length}
            </Button>
          </div>
        }
      >
        <FilterPanel filters={filters} update={update} className="px-5 py-6 sm:px-8" />
      </Drawer>
    </>
  );
}
