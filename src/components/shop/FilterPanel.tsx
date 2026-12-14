"use client";

import { useEffect, useId, useState } from "react";
import { Search, X } from "lucide-react";
import { products } from "@/data/products";
import { CATEGORIES } from "@/lib/types";
import { PRICE_RANGES, VIEWS, filterProducts, type CatalogFilters } from "@/lib/catalog";
import { cn } from "@/lib/cn";

interface FilterPanelProps {
  filters: CatalogFilters;
  update: (patch: Partial<Record<keyof CatalogFilters, string | null>>) => void;
  className?: string;
}

function Option({
  selected,
  onSelect,
  label,
  count,
  name,
}: {
  selected: boolean;
  onSelect: () => void;
  label: string;
  count: number;
  name: string;
}) {
  return (
    <li>
      <label
        className={cn(
          "group flex cursor-pointer items-center justify-between py-1.5 text-sm transition-colors",
          selected ? "text-espresso" : "text-espresso/60 hover:text-espresso",
          count === 0 && !selected && "opacity-40",
        )}
      >
        <span className="flex items-center gap-3">
          <input type="radio" name={name} checked={selected} onChange={onSelect} className="peer sr-only" />
          <span
            aria-hidden
            className={cn(
              "h-px transition-all duration-500 ease-luxe peer-focus-visible:w-5 peer-focus-visible:bg-walnut",
              selected ? "w-5 bg-espresso" : "w-0 bg-taupe group-hover:w-3",
            )}
          />
          <span className="peer-focus-visible:underline">{label}</span>
        </span>
        <span className="text-[0.7rem] text-taupe tabular-nums">{count}</span>
      </label>
    </li>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-6">
      <legend className="eyebrow float-left mb-4 w-full text-taupe">{title}</legend>
      <ul className="clear-both space-y-0.5">{children}</ul>
    </fieldset>
  );
}

export function FilterPanel({ filters, update, className }: FilterPanelProps) {
  const searchId = useId();
  const groupName = useId();
  const [query, setQuery] = useState(filters.q);

  // Keep the field in step when the query changes elsewhere (header search, chips).
  const [syncedQ, setSyncedQ] = useState(filters.q);
  if (filters.q !== syncedQ) {
    setSyncedQ(filters.q);
    setQuery(filters.q);
  }

  // Debounce typing into the URL.
  useEffect(() => {
    if (query === filters.q) return;
    const timer = window.setTimeout(() => update({ q: query.trim() || null }), 300);
    return () => window.clearTimeout(timer);
  }, [query, filters.q, update]);

  const byCategory = filterProducts(products, filters, "category");
  const byView = filterProducts(products, filters, "view");
  const byPrice = filterProducts(products, filters, "price");

  return (
    <div className={cn("space-y-8", className)}>
      <div>
        <label htmlFor={searchId} className="eyebrow mb-3 block text-taupe">
          Search
        </label>
        <div className="flex items-center gap-2 border-b border-line-strong focus-within:border-espresso">
          <Search className="size-4 shrink-0 text-taupe" strokeWidth={1.25} aria-hidden />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") update({ q: query.trim() || null });
            }}
            placeholder="Name, material, colour…"
            className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-taupe/80"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                update({ q: null });
              }}
              className="grid size-7 place-items-center text-taupe hover:text-espresso"
              aria-label="Clear search"
            >
              <X className="size-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      <Group title="Category">
        <Option
          name={`${groupName}-category`}
          label="All furniture"
          selected={filters.category === null}
          onSelect={() => update({ category: null })}
          count={byCategory.length}
        />
        {CATEGORIES.map((category) => (
          <Option
            key={category.slug}
            name={`${groupName}-category`}
            label={category.label}
            selected={filters.category === category.slug}
            onSelect={() => update({ category: category.slug })}
            count={byCategory.filter((product) => product.category === category.slug).length}
          />
        ))}
      </Group>

      <Group title="Edit">
        {VIEWS.map((view) => (
          <Option
            key={view.id}
            name={`${groupName}-view`}
            label={view.label}
            selected={filters.view === view.id}
            onSelect={() => update({ view: view.id === "all" ? null : view.id })}
            count={
              view.id === "all"
                ? byView.length
                : byView.filter((product) =>
                    view.id === "new"
                      ? product.isNew
                      : view.id === "bestsellers"
                        ? product.isBestseller
                        : product.compareAtPrice !== undefined,
                  ).length
            }
          />
        ))}
      </Group>

      <Group title="Price">
        <Option
          name={`${groupName}-price`}
          label="Any price"
          selected={filters.price === null}
          onSelect={() => update({ price: null })}
          count={byPrice.length}
        />
        {PRICE_RANGES.map((range) => (
          <Option
            key={range.id}
            name={`${groupName}-price`}
            label={range.label}
            selected={filters.price === range.id}
            onSelect={() => update({ price: range.id })}
            count={byPrice.filter((product) => product.price >= range.min && product.price <= range.max).length}
          />
        ))}
      </Group>
    </div>
  );
}
