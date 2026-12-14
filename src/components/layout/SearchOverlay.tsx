"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { products } from "@/data/products";
import { useDialog } from "@/hooks/useDialog";
import { formatPrice } from "@/lib/format";
import { matchesQuery } from "@/lib/search";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const suggestions = ["Walnut", "Bouclé", "Dining table", "Leather", "Oak", "Velvet"];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  return <AnimatePresence>{open && <SearchPanel onClose={onClose} />}</AnimatePresence>;
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(true, onClose);
  const router = useRouter();
  const [query, setQuery] = useState("");

  const results = useMemo(
    () => (query.trim().length < 2 ? [] : products.filter((product) => matchesQuery(product, query)).slice(0, 6)),
    [query],
  );

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60]">
      <motion.div
        className="absolute inset-0 bg-espresso/40 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="absolute inset-x-0 top-0 max-h-[92dvh] overflow-y-auto bg-ivory shadow-soft"
        initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        exit={{ y: "-100%" }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="container-luxe py-6 lg:py-10">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="grid size-10 place-items-center transition-transform duration-500 ease-luxe hover:rotate-90"
              aria-label="Close search"
            >
              <X className="size-5" strokeWidth={1.25} />
            </button>
          </div>
          <form onSubmit={submit} role="search" className="mx-auto max-w-4xl">
            <label htmlFor="site-search" className="eyebrow mb-4 block text-taupe">
              Search the collection
            </label>
            <div className="flex items-center gap-4 border-b border-espresso pb-3">
              <Search className="size-6 shrink-0 text-taupe" strokeWidth={1.25} aria-hidden />
              <input
                id="site-search"
                data-autofocus
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Sofas, walnut, bouclé…"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent font-display text-3xl outline-none placeholder:text-taupe/70 sm:text-5xl"
              />
              <button type="submit" className="grid size-10 shrink-0 place-items-center" aria-label="Show all results">
                <ArrowRight className="size-5" strokeWidth={1.25} />
              </button>
            </div>
          </form>

          <div className="mx-auto mt-8 max-w-4xl pb-4">
            {query.trim().length < 2 ? (
              <div>
                <p className="eyebrow mb-4 text-taupe">Popular searches</p>
                <ul className="flex flex-wrap gap-2">
                  {suggestions.map((term) => (
                    <li key={term}>
                      <button
                        type="button"
                        onClick={() => setQuery(term)}
                        className="border border-line-strong px-4 py-2 text-xs tracking-wide transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                      >
                        {term}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : results.length === 0 ? (
              <p className="text-sm text-espresso/70" role="status">
                Nothing matches “{query}”. Try a material such as oak or leather.
              </p>
            ) : (
              <div>
                <p className="eyebrow mb-4 text-taupe" role="status">
                  {results.length === 6 ? "Top results" : `${results.length} result${results.length > 1 ? "s" : ""}`}
                </p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link href={`/shop/${product.slug}`} onClick={onClose} className="group block">
                        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                          <Image
                            src={product.colors[0].image}
                            alt=""
                            fill
                            sizes="(min-width: 640px) 30vw, 50vw"
                            className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-3 font-display text-xl leading-tight">{product.name}</p>
                        <p className="text-xs text-espresso/60">{formatPrice(product.price)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
