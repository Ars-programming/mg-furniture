"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { bestsellers } from "@/data/products";
import type { CollectionSlug } from "@/lib/types";
import { cn } from "@/lib/cn";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

const tabs: { id: "all" | CollectionSlug; label: string }[] = [
  { id: "all", label: "All" },
  { id: "living", label: "Living" },
  { id: "dining", label: "Dining" },
  { id: "bedroom", label: "Bedroom" },
  { id: "storage", label: "Storage" },
];

export function Bestsellers() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("all");
  const available = tabs.filter((tab) => tab.id === "all" || bestsellers.some((p) => p.collection === tab.id));
  const shown = (active === "all" ? bestsellers : bestsellers.filter((p) => p.collection === active)).slice(0, 8);

  return (
    <section aria-labelledby="bestsellers-title" className="container-luxe py-24 sm:py-32 lg:py-40">
      <SectionHeading
        eyebrow="Most loved"
        title={<span id="bestsellers-title">Bestsellers</span>}
        intro="The pieces our clients return to, season after season."
        action={
          <ButtonLink href="/shop?view=bestsellers" variant="ghost">
            View all bestsellers
          </ButtonLink>
        }
      />

      <div
        role="tablist"
        aria-label="Filter bestsellers by room"
        className="scrollbar-none mt-12 -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
      >
        {available.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              "shrink-0 border px-5 py-2.5 text-[0.68rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300",
              active === tab.id
                ? "border-espresso bg-espresso text-ivory"
                : "border-line-strong text-espresso/70 hover:border-espresso hover:text-espresso",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((product, i) => (
            <motion.li
              key={product.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <ProductCard product={product} sizes="(min-width: 1024px) 23vw, 46vw" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
