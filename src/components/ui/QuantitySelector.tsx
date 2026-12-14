"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
  size?: "sm" | "md";
}

export function QuantitySelector({ value, onChange, min = 1, max = 10, label, size = "md" }: QuantitySelectorProps) {
  const button = cn(
    "grid place-items-center text-espresso/70 transition-colors hover:text-espresso disabled:opacity-30",
    size === "md" ? "size-12" : "size-8",
  );
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex items-center border border-line-strong", size === "md" ? "h-14" : "h-9")}
    >
      <button
        type="button"
        className={button}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="size-3.5" strokeWidth={1.5} />
      </button>
      <output aria-live="polite" className={cn("text-center tabular-nums", size === "md" ? "w-10 text-sm" : "w-7 text-xs")}>
        {value}
      </output>
      <button
        type="button"
        className={button}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="size-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
