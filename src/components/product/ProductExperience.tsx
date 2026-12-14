"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Leaf, ShieldCheck, Truck } from "lucide-react";
import { CATEGORIES, type Product } from "@/lib/types";
import { cn } from "@/lib/cn";
import { MAX_QUANTITY, useCart } from "@/store/cart";
import { Price } from "@/components/ui/Price";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Button } from "@/components/ui/Button";
import { ProductGallery } from "./ProductGallery";
import { ProductAccordion } from "./ProductAccordion";

/** Reads ?color= from the URL. Rendered inside a Suspense boundary. */
export function ProductExperienceFromUrl({ product }: { product: Product }) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("color");
  const initial = Math.max(0, product.colors.findIndex((color) => color.id === requested));
  return <ProductExperience product={product} initialColor={initial} syncUrl />;
}

interface ProductExperienceProps {
  product: Product;
  initialColor?: number;
  syncUrl?: boolean;
}

export function ProductExperience({ product, initialColor = 0, syncUrl = false }: ProductExperienceProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [colorIndex, setColorIndex] = useState(initialColor);
  // Follow the URL when it changes from outside (e.g. back/forward navigation).
  const [seenInitial, setSeenInitial] = useState(initialColor);
  if (initialColor !== seenInitial) {
    setSeenInitial(initialColor);
    setColorIndex(initialColor);
  }
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCart((state) => state.addItem);
  const openCart = useCart((state) => state.open);

  const color = product.colors[colorIndex];
  const category = CATEGORIES.find((c) => c.slug === product.category)!;
  const otherFinishes = product.colors.filter((_, i) => i !== colorIndex).map((c) => c.image);
  const images = [color.image, ...product.gallery, ...otherFinishes];

  const selectColor = (index: number) => {
    setColorIndex(index);
    if (syncUrl) {
      const id = product.colors[index].id;
      router.replace(index === 0 ? pathname : `${pathname}?color=${id}`, { scroll: false });
    }
  };

  const addToCart = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        colorId: color.id,
        colorName: color.name,
        image: color.image,
        price: product.price,
      },
      quantity,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
    openCart();
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-20">
      <div className="min-w-0 lg:col-span-7">
        <ProductGallery key={color.id} images={images} name={product.name} colorName={color.name} />
      </div>

      <div className="min-w-0 lg:col-span-5">
        <div className="lg:sticky lg:top-[100px]">
          <Link
            href={`/shop?category=${category.slug}`}
            className="eyebrow link-underline text-walnut"
          >
            {category.label}
          </Link>
          <h1 className="display mt-4 text-[2.8rem] sm:text-6xl lg:text-[4.2rem]">{product.name}</h1>
          <p className="mt-3 font-display text-xl text-espresso/70 italic">{product.tagline}</p>

          <div className="mt-8 flex items-center gap-4">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} className="text-xl" />
            {product.isNew && (
              <span className="border border-espresso px-2 py-0.5 text-[0.58rem] font-semibold tracking-[0.2em] uppercase">
                New
              </span>
            )}
            {product.compareAtPrice && (
              <span className="bg-walnut px-2 py-0.5 text-[0.58rem] font-semibold tracking-[0.2em] text-ivory uppercase">
                Winter Edit
              </span>
            )}
          </div>

          <p className="mt-8 text-[0.95rem] leading-relaxed text-espresso/75">{product.description}</p>

          {/* Finish selector */}
          <fieldset className="mt-10">
            <legend className="mb-4 flex w-full items-baseline justify-between text-xs">
              <span className="eyebrow">Finish</span>
              <span className="text-espresso/70" aria-live="polite">
                {color.name}
              </span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((option, index) => (
                <label
                  key={option.id}
                  className={cn(
                    "group relative flex cursor-pointer items-center gap-3 border py-2 pr-4 pl-2 text-xs transition-colors duration-300",
                    index === colorIndex ? "border-espresso" : "border-line-strong hover:border-taupe",
                  )}
                >
                  <input
                    type="radio"
                    name={`${product.slug}-finish`}
                    checked={index === colorIndex}
                    onChange={() => selectColor(index)}
                    className="peer sr-only"
                  />
                  <span
                    className="size-7 rounded-full border border-espresso/10"
                    style={{ backgroundColor: option.hex }}
                    aria-hidden
                  />
                  <span className="peer-focus-visible:underline">{option.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Purchase */}
          <div className="mt-8 flex gap-3">
            <QuantitySelector value={quantity} onChange={setQuantity} max={MAX_QUANTITY} label="Quantity" />
            <Button onClick={addToCart} className="h-14 flex-1" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={added ? "added" : "add"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-2"
                >
                  {added ? (
                    <>
                      <Check className="size-4" strokeWidth={1.5} /> Added to cart
                    </>
                  ) : (
                    "Add to cart"
                  )}
                </motion.span>
              </AnimatePresence>
            </Button>
          </div>
          <p className="mt-3 text-xs text-espresso/60">
            Made to order · Ships in {product.leadTime}
          </p>

          <ul className="mt-8 grid gap-3 border-y border-line py-6 text-xs text-espresso/75 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <li className="flex items-center gap-2.5">
              <Truck className="size-4 shrink-0 text-walnut" strokeWidth={1.25} /> White-glove delivery
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="size-4 shrink-0 text-walnut" strokeWidth={1.25} /> 10-year guarantee
            </li>
            <li className="flex items-center gap-2.5">
              <Leaf className="size-4 shrink-0 text-walnut" strokeWidth={1.25} /> Responsibly sourced
            </li>
          </ul>

          <ProductAccordion product={product} />
        </div>
      </div>
    </div>
  );
}
