"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { newArrivals } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function NewArrivals() {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const update = () => {
      const max = node.scrollWidth - node.clientWidth;
      setCanPrev(node.scrollLeft > 4);
      setCanNext(node.scrollLeft < max - 4);
      setProgress(max > 0 ? node.scrollLeft / max : 1);
    };
    update();
    node.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      node.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollBy = (direction: 1 | -1) => {
    const node = track.current;
    if (!node) return;
    const card = node.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : node.clientWidth * 0.8;
    node.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const control =
    "grid size-12 place-items-center rounded-full border border-line-strong transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-ivory disabled:pointer-events-none disabled:opacity-30";

  return (
    <section aria-labelledby="new-title" className="overflow-hidden bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-luxe grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <p className="eyebrow mb-6 text-walnut">Just arrived</p>
          <h2 id="new-title" className="display text-[2.6rem] sm:text-5xl lg:text-6xl">
            New <em>arrivals</em>
          </h2>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-espresso/70">
            Fresh from the workshop: new silhouettes, finishes and materials for the season ahead.
          </p>
          <div className="mt-10 hidden gap-3 lg:flex">
            <button type="button" className={control} onClick={() => scrollBy(-1)} disabled={!canPrev} aria-label="Previous products">
              <ArrowLeft className="size-4" strokeWidth={1.25} />
            </button>
            <button type="button" className={control} onClick={() => scrollBy(1)} disabled={!canNext} aria-label="Next products">
              <ArrowRight className="size-4" strokeWidth={1.25} />
            </button>
          </div>
          <ButtonLink href="/shop?view=new" variant="ghost" className="mt-8">
            Shop new arrivals
          </ButtonLink>
        </Reveal>

        <div className="min-w-0 lg:col-span-9">
          <ul
            ref={track}
            className="scrollbar-none -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:gap-6 md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:scroll-px-0 lg:px-0"
            aria-label="New arrivals"
          >
            {newArrivals.map((product) => (
              <li key={product.id} className="w-[72%] shrink-0 snap-start xs:w-[62%] sm:w-[44%] lg:w-[36%] xl:w-[31%]">
                <ProductCard product={product} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 70vw" />
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-6">
            <div className="h-px flex-1 bg-line" aria-hidden>
              <div
                className="h-px bg-espresso transition-[width] duration-300"
                style={{ width: `${Math.max(12, progress * 100)}%` }}
              />
            </div>
            <div className="flex gap-3 lg:hidden">
              <button type="button" className={control} onClick={() => scrollBy(-1)} disabled={!canPrev} aria-label="Previous products">
                <ArrowLeft className="size-4" strokeWidth={1.25} />
              </button>
              <button type="button" className={control} onClick={() => scrollBy(1)} disabled={!canNext} aria-label="Next products">
                <ArrowRight className="size-4" strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
