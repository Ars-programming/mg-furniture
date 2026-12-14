"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { categoryImages } from "@/data/collections";
import { CATEGORIES } from "@/lib/types";
import { cn } from "@/lib/cn";
import { selectCount, useCart } from "@/store/cart";
import { Wordmark } from "./Wordmark";
import { MobileMenu } from "./MobileMenu";
import { SearchOverlay } from "./SearchOverlay";

export const primaryNav = [
  { href: "/shop?view=new", label: "New In" },
  { href: "/shop?view=bestsellers", label: "Bestsellers" },
  { href: "/shop?view=sale", label: "Winter Edit" },
  { href: "/about", label: "Our Story" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hovered, setHovered] = useState<(typeof CATEGORIES)[number]["slug"]>("sofas");
  const megaId = useId();
  const closeTimer = useRef<number | null>(null);

  const count = useCart(selectCount);
  const hasHydrated = useCart((state) => state.hasHydrated);
  const openCart = useCart((state) => state.open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close transient menus whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMegaOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const openMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  const transparent = isHome && !scrolled && !megaOpen;
  const iconButton =
    "relative grid size-10 place-items-center transition-opacity duration-300 hover:opacity-60";

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background-color,color,border-color,box-shadow] duration-500 ease-luxe",
          transparent
            ? "border-b border-ivory/15 bg-transparent text-ivory"
            : "border-b border-line bg-ivory/95 text-espresso backdrop-blur-md",
        )}
        onMouseLeave={scheduleClose}
      >
        <div className="container-luxe grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-[76px]">
          {/* Left: navigation */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              className={cn(iconButton, "-ml-2 lg:hidden")}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="size-5" strokeWidth={1.25} />
            </button>
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-8 text-[0.7rem] font-semibold tracking-[0.2em] uppercase">
                <li onMouseEnter={openMega}>
                  <button
                    type="button"
                    className="link-underline py-2 uppercase tracking-[0.2em]"
                    aria-expanded={megaOpen}
                    aria-controls={megaId}
                    onClick={() => setMegaOpen((open) => !open)}
                    onFocus={openMega}
                  >
                    Shop
                  </button>
                </li>
                {primaryNav.map((item) => (
                  <li key={item.href} onMouseEnter={scheduleClose}>
                    <Link href={item.href} className="link-underline py-2">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Centre: wordmark */}
          <Link href="/" aria-label="M&G Furniture, home" className="justify-self-center">
            <Wordmark className="scale-90 lg:scale-100" />
          </Link>

          {/* Right: utilities */}
          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              className={iconButton}
              onClick={() => setSearchOpen(true)}
              aria-label="Search the collection"
            >
              <Search className="size-[1.15rem]" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              className={cn(iconButton, "-mr-2")}
              onClick={openCart}
              aria-label={hasHydrated && count > 0 ? `Open cart, ${count} items` : "Open cart"}
            >
              <ShoppingBag className="size-[1.15rem]" strokeWidth={1.25} />
              <AnimatePresence>
                {hasHydrated && count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    className={cn(
                      "absolute top-1 right-0.5 grid size-4 place-items-center rounded-full text-[0.55rem] font-bold tabular-nums",
                      transparent ? "bg-ivory text-espresso" : "bg-walnut text-ivory",
                    )}
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id={megaId}
              key="mega"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openMega}
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a")) setMegaOpen(false);
              }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-ivory text-espresso shadow-soft lg:block"
            >
              <div className="container-luxe grid grid-cols-12 gap-10 py-12">
                <div className="col-span-3">
                  <p className="eyebrow mb-6 text-taupe">Discover</p>
                  <ul className="space-y-3 font-display text-2xl">
                    <li>
                      <Link href="/shop" className="link-underline">
                        All Furniture
                      </Link>
                    </li>
                    <li>
                      <Link href="/shop?view=new" className="link-underline">
                        New Arrivals
                      </Link>
                    </li>
                    <li>
                      <Link href="/shop?view=bestsellers" className="link-underline">
                        Bestsellers
                      </Link>
                    </li>
                    <li>
                      <Link href="/shop?view=sale" className="link-underline italic text-walnut">
                        The Winter Edit
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="col-span-5">
                  <p className="eyebrow mb-6 text-taupe">Categories</p>
                  <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm">
                    {CATEGORIES.map((category) => (
                      <li key={category.slug}>
                        <Link
                          href={`/shop?category=${category.slug}`}
                          className="group/cat flex items-center justify-between border-b border-line py-2.5 transition-colors hover:border-espresso"
                          onMouseEnter={() => setHovered(category.slug)}
                          onFocus={() => setHovered(category.slug)}
                        >
                          {category.label}
                          <span className="text-taupe transition-transform duration-500 ease-luxe group-hover/cat:translate-x-1">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative col-span-4 aspect-[4/3] overflow-hidden bg-sand">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={hovered}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Image
                        src={categoryImages[hovered]}
                        alt=""
                        fill
                        sizes="30vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <p className="absolute bottom-4 left-4 bg-ivory/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.2em] uppercase">
                    {CATEGORIES.find((category) => category.slug === hovered)?.label}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
