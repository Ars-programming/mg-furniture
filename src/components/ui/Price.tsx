import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

interface PriceProps {
  price: number;
  compareAtPrice?: number;
  className?: string;
}

export function Price({ price, compareAtPrice, className }: PriceProps) {
  const onSale = compareAtPrice !== undefined && compareAtPrice > price;
  return (
    <p className={cn("flex items-baseline gap-2.5 tabular-nums", className)}>
      <span className={cn(onSale && "text-walnut")}>
        {onSale && <span className="sr-only">Sale price </span>}
        {formatPrice(price)}
      </span>
      {onSale && (
        <s className="text-[0.85em] text-taupe">
          <span className="sr-only">Original price </span>
          {formatPrice(compareAtPrice)}
        </s>
      )}
    </p>
  );
}
