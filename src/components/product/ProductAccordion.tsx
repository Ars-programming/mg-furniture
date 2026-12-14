"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/cn";

export function ProductAccordion({ product }: { product: Product }) {
  const [open, setOpen] = useState<string | null>("specs");
  const baseId = useId();

  const sections = [
    {
      id: "specs",
      title: "Specifications",
      content: (
        <dl className="divide-y divide-line text-sm">
          {product.specs.map((spec) => (
            <div key={spec.label} className="grid grid-cols-[8rem_1fr] gap-4 py-3">
              <dt className="text-espresso/55">{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: "materials",
      title: "Materials & care",
      content: (
        <div className="space-y-4 text-sm leading-relaxed text-espresso/75">
          <ul className="space-y-1.5">
            {product.materials.map((material) => (
              <li key={material} className="flex items-center gap-3">
                <span className="h-px w-3 bg-taupe" aria-hidden />
                {material}
              </li>
            ))}
          </ul>
          <p>
            Dust with a soft, dry cloth and keep away from direct heat. Solid timber is a living material: small
            variations in grain and tone are part of its character. Upholstery can be refreshed by our atelier at
            any point in the life of the piece.
          </p>
        </div>
      ),
    },
    {
      id: "delivery",
      title: "Delivery & returns",
      content: (
        <div className="space-y-3 text-sm leading-relaxed text-espresso/75">
          <p>
            Made to order and delivered in {product.leadTime}. Our white-glove team will place, unpack and assemble
            your piece, and take all packaging away.
          </p>
          <p>Complimentary on orders over $2,500. Returns accepted within 30 days of delivery.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-2">
      {sections.map((section) => {
        const expanded = open === section.id;
        const panelId = `${baseId}-${section.id}`;
        return (
          <div key={section.id} className="border-b border-line">
            <h2>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : section.id)}
                className="flex w-full items-center justify-between py-5 text-left text-[0.7rem] font-semibold tracking-[0.2em] uppercase"
              >
                {section.title}
                <Plus
                  className={cn("size-4 transition-transform duration-500 ease-luxe", expanded && "rotate-45")}
                  strokeWidth={1.25}
                  aria-hidden
                />
              </button>
            </h2>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={panelId}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6">{section.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
