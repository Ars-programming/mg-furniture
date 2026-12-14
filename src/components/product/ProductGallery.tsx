"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface ProductGalleryProps {
  images: string[];
  name: string;
  colorName: string;
}

/**
 * Editorial gallery: one large frame with a slow crossfade, a numbered
 * counter and a filmstrip. The parent remounts it (by key) when the finish
 * changes, so the newly selected colour is always shown first.
 */
export function ProductGallery({ images, name, colorName }: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex((next + images.length) % images.length);
  };

  const alt = (i: number) => (i === 0 ? `${name} in ${colorName}` : `${name}, view ${i + 1}`);

  return (
    <div className="lg:sticky lg:top-[100px]">
      <div
        className="group relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-[5/4] lg:aspect-[6/5]"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${name} images`}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(index + 1);
          if (event.key === "ArrowLeft") go(index - 1);
        }}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={images[index]}
            className="absolute inset-0"
            custom={direction}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={images[index]}
              alt={alt(index)}
              fill
              preload={index === 0}
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={85}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between sm:inset-x-6 sm:bottom-6">
              <p className="bg-ivory/90 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.2em] tabular-nums backdrop-blur" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  className="grid size-11 place-items-center bg-ivory/90 backdrop-blur transition-colors hover:bg-espresso hover:text-ivory"
                  aria-label="Previous image"
                >
                  <ArrowLeft className="size-4" strokeWidth={1.25} />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  className="grid size-11 place-items-center bg-ivory/90 backdrop-blur transition-colors hover:bg-espresso hover:text-ivory"
                  aria-label="Next image"
                >
                  <ArrowRight className="size-4" strokeWidth={1.25} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <ul className="scrollbar-none mt-3 flex gap-3 overflow-x-auto" aria-label="Choose an image">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "relative block aspect-square w-[72px] overflow-hidden bg-sand transition-opacity duration-300 sm:w-[88px]",
                  i === index ? "opacity-100" : "opacity-50 hover:opacity-90",
                )}
              >
                <Image src={src} alt="" fill sizes="88px" className="object-cover" />
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 bg-espresso transition-transform duration-500 ease-luxe",
                    i === index ? "scale-x-100" : "scale-x-0",
                  )}
                  aria-hidden
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
