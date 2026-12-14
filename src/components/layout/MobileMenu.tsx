"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Drawer } from "@/components/ui/Drawer";
import { CATEGORIES } from "@/lib/types";
import { primaryNav } from "./Header";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const item = {
  hidden: { opacity: 0, x: -16 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.25 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeOnLink = (event: React.MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) onClose();
  };

  return (
    <Drawer open={open} onClose={onClose} title="Menu" side="left">
      <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 py-8 sm:px-8" onClick={closeOnLink}>
        <ul className="space-y-1">
          {[{ href: "/shop", label: "Shop All" }, ...primaryNav].map((link, i) => (
            <motion.li key={link.href} custom={i} variants={item} initial="hidden" animate="show">
              <Link href={link.href} className="block py-2 font-display text-[2.1rem] leading-tight">
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>
        <p className="eyebrow mt-10 mb-4 text-taupe">Categories</p>
        <ul className="grid grid-cols-2 gap-x-6">
          {CATEGORIES.map((category, i) => (
            <motion.li key={category.slug} custom={i + 5} variants={item} initial="hidden" animate="show">
              <Link
                href={`/shop?category=${category.slug}`}
                className="block border-b border-line py-3 text-sm"
              >
                {category.label}
              </Link>
            </motion.li>
          ))}
        </ul>
        <div className="mt-auto pt-12 text-xs leading-relaxed text-espresso/60">
          <p className="eyebrow mb-2 text-espresso">Showroom</p>
          <p>Via della Spiga 14, Milan</p>
          <p>Tuesday to Saturday, 10:00–19:00</p>
        </div>
      </nav>
    </Drawer>
  );
}
