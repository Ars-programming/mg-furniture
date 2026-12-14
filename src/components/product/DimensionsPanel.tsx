"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

type Unit = "cm" | "in";

const format = (cm: number, unit: Unit) => (unit === "cm" ? `${cm} cm` : `${(cm / 2.54).toFixed(1)}″`);

export function DimensionsPanel({ product }: { product: Product }) {
  const [unit, setUnit] = useState<Unit>("cm");
  const { width, depth, height, seatHeight } = product.dimensions;
  const items = [
    { label: "Width", value: width },
    { label: "Depth", value: depth },
    { label: "Height", value: height },
    ...(seatHeight ? [{ label: "Seat height", value: seatHeight }] : []),
  ];

  // Proportional elevation drawing: a box scaled to the piece's footprint.
  const max = Math.max(width, height);
  const w = (width / max) * 190;
  const h = (height / max) * 190;

  return (
    <section aria-labelledby="dimensions-title" className="bg-white py-20 sm:py-28">
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-5 text-walnut">Dimensions</p>
          <h2 id="dimensions-title" className="display text-4xl sm:text-5xl">
            Measured for <em>your room</em>
          </h2>
          <div role="radiogroup" aria-label="Units" className="mt-8 inline-flex border border-line-strong p-1">
            {(["cm", "in"] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={unit === option}
                onClick={() => setUnit(option)}
                className={cn(
                  "px-4 py-1.5 text-[0.66rem] font-semibold tracking-[0.2em] uppercase transition-colors",
                  unit === option ? "bg-espresso text-ivory" : "text-espresso/60 hover:text-espresso",
                )}
              >
                {option === "cm" ? "Centimetres" : "Inches"}
              </button>
            ))}
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-2">
            {items.map((item) => (
              <div key={item.label} className="border-t border-line pt-4">
                <dt className="text-[0.65rem] tracking-[0.18em] text-taupe uppercase">{item.label}</dt>
                <dd className="mt-2 font-display text-3xl tabular-nums">{format(item.value, unit)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.15}>
          <figure className="flex aspect-[4/3] items-center justify-center bg-ivory">
            <svg viewBox="0 0 360 280" className="w-[80%] max-w-md text-espresso" role="img" aria-label={`Elevation drawing: ${format(width, unit)} wide by ${format(height, unit)} high`}>
              <g transform={`translate(${(360 - w) / 2} ${(260 - h) / 2 + 10})`} fill="none" stroke="currentColor">
                <rect width={w} height={h} strokeWidth="1" />
                {seatHeight && (
                  <line x1="0" x2={w} y1={h - (seatHeight / max) * 190} y2={h - (seatHeight / max) * 190} strokeDasharray="3 4" strokeWidth="0.75" opacity="0.5" />
                )}
                <g strokeWidth="0.75" opacity="0.6">
                  <line x1="0" x2={w} y1={h + 18} y2={h + 18} />
                  <line x1="0" x2="0" y1={h + 13} y2={h + 23} />
                  <line x1={w} x2={w} y1={h + 13} y2={h + 23} />
                  <line x1={w + 18} x2={w + 18} y1="0" y2={h} />
                  <line x1={w + 13} x2={w + 23} y1="0" y2="0" />
                  <line x1={w + 13} x2={w + 23} y1={h} y2={h} />
                </g>
              </g>
              <text x="180" y={(260 - h) / 2 + 10 + h + 38} textAnchor="middle" className="fill-current text-[11px] tracking-widest">
                {format(width, unit)}
              </text>
              <text
                x={(360 - w) / 2 + w + 30}
                y={(260 - h) / 2 + 10 + h / 2}
                textAnchor="start"
                dominantBaseline="middle"
                className="fill-current text-[11px] tracking-widest"
              >
                {format(height, unit)}
              </text>
            </svg>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
