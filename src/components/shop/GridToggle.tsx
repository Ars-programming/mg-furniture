"use client";

import { Grid2x2, Grid3x3, Square } from "lucide-react";
import { cn } from "@/lib/cn";

export type GridDensity = 2 | 3 | 4;

const options: { value: GridDensity; label: string; Icon: typeof Square; className?: string }[] = [
  { value: 2, label: "Large images", Icon: Square },
  { value: 3, label: "Standard grid", Icon: Grid2x2 },
  { value: 4, label: "Compact grid", Icon: Grid3x3, className: "hidden xl:grid" },
];

export function GridToggle({ value, onChange }: { value: GridDensity; onChange: (value: GridDensity) => void }) {
  return (
    <div role="radiogroup" aria-label="Grid layout" className="flex items-center gap-0.5">
      {options.map(({ value: option, label, Icon, className }) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={value === option}
          aria-label={label}
          title={label}
          onClick={() => onChange(option)}
          className={cn(
            "grid size-8 place-items-center transition-colors",
            value === option ? "text-espresso" : "text-taupe hover:text-espresso",
            className,
          )}
        >
          <Icon className="size-4" strokeWidth={1.25} />
        </button>
      ))}
    </div>
  );
}
