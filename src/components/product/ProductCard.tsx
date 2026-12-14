"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { Price } from "@/components/ui/Price";
import { CATEGORIES, type Product } from "@/lib/types";
import { cn } from "@/lib/cn";
import { useCart } from "@/store/cart";

interface ProductCardProps {
  product: Product;
  sizes?: string;
  aspect?: "portrait" | "square" | "landscape";
  className?: string;
  preload?: boolean;
}

const aspectClass = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[5/4]",
} as const;

export function ProductCard({
  product,
  sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw",
  aspect = "portrait",
  className,
  preload,
}: ProductCardProps) {
  const [colorIndex, setColorIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const addItem = useCart((state) => state.addItem);
  const openCart = useCart((state) => state.open);

  const color = product.colors[colorIndex];
  const secondary = product.gallery[0];
  const onSale = product.compareAtPrice !== undefined;
  const discount = onSale ? Math.round((1 - product.price / product.compareAtPrice!) * 100) : 0;
  const href = `/shop/${product.slug}${colorIndex > 0 ? `?color=${color.id}` : ""}`;
  const category = CATEGORIES.find((c) => c.slug === product.category)?.label;

  const quickAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      colorId: color.id,
      colorName: color.name,
      image: color.image,
      price: product.price,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
    openCart();
  };

  return (
    <article className={cn("group/card relative", className)}>
      <div className={cn("relative overflow-hidden bg-sand", aspectClass[aspect])}>
        <Link href={href} className="absolute inset-0" aria-label={`${product.name}, ${color.name}`}>
          <Image
            src={color.image}
            alt={`${product.name} in ${color.name}`}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover transition-[transform,opacity] duration-[1.2s] ease-luxe group-hover/card:scale-[1.04] group-hover/card:opacity-0"
          />
          {secondary && (
            <Image
              src={secondary}
              alt=""
              fill
              sizes={sizes}
              className="scale-[1.04] object-cover opacity-0 transition-[transform,opacity] duration-[1.2s] ease-luxe group-hover/card:scale-100 group-hover/card:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5 sm:top-4 sm:left-4">
          {product.isNew && (
            <span className="bg-ivory/95 px-2.5 py-1 text-[0.58rem] font-semibold tracking-[0.2em] uppercase">New</span>
          )}
          {onSale && (
            <span className="bg-walnut px-2.5 py-1 text-[0.58rem] font-semibold tracking-[0.2em] text-ivory uppercase">
              −{discount}%
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={quickAdd}
          className="absolute right-3 bottom-3 left-3 flex translate-y-0 items-center justify-center gap-2 bg-ivory/95 py-3 text-[0.62rem] font-semibold tracking-[0.2em] uppercase opacity-100 backdrop-blur transition-all duration-500 ease-luxe hover:bg-espresso hover:text-ivory focus-visible:translate-y-0 focus-visible:opacity-100 sm:right-4 sm:bottom-4 sm:left-4 lg:translate-y-3 lg:opacity-0 lg:group-hover/card:translate-y-0 lg:group-hover/card:opacity-100"
          aria-label={`Add ${product.name} in ${color.name} to cart`}
        >
          {added ? <Check className="size-3.5" strokeWidth={1.5} /> : <Plus className="size-3.5" strokeWidth={1.5} />}
          <span className="hidden xs:inline">{added ? "Added" : "Quick add"}</span>
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div className="min-w-0">
          <p className="mb-1 text-[0.6rem] font-semibold tracking-[0.2em] text-taupe uppercase">{category}</p>
          <h3 className="font-display text-[1.35rem] leading-tight sm:text-[1.5rem]">
            <Link href={href} className="transition-colors hover:text-walnut">
              {product.name}
            </Link>
          </h3>
        </div>
        <Price
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          className="shrink-0 text-sm sm:flex-col sm:items-end sm:gap-0 sm:pt-4"
        />
      </div>

      {product.colors.length > 1 && (
        <div className="mt-3 flex items-center gap-2" role="radiogroup" aria-label={`${product.name} finishes`}>
          {product.colors.map((option, index) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={index === colorIndex}
              aria-label={option.name}
              title={option.name}
              onClick={() => setColorIndex(index)}
              className={cn(
                "size-4 rounded-full border border-espresso/15 ring-offset-2 ring-offset-ivory transition-shadow",
                index === colorIndex ? "ring-1 ring-espresso" : "hover:ring-1 hover:ring-taupe",
              )}
              style={{ backgroundColor: option.hex }}
            />
          ))}
        </div>
      )}
    </article>
  );
}
