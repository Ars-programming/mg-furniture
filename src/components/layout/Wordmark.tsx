import { cn } from "@/lib/cn";

interface WordmarkProps {
  className?: string;
  /** Show the FURNITURE descriptor beneath the monogram. */
  withDescriptor?: boolean;
}

/**
 * The M&G wordmark: a high-contrast serif monogram with an italic ampersand,
 * set slightly lower than the capitals, over a widely tracked descriptor.
 */
export function Wordmark({ className, withDescriptor = true }: WordmarkProps) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span className="font-display text-[1.9rem] font-medium tracking-[0.04em]">
        M<span className="relative top-[0.04em] mx-[0.04em] font-light italic">&amp;</span>G
      </span>
      {withDescriptor && (
        <span className="mt-1 pl-[0.5em] text-[0.5rem] font-semibold tracking-[0.5em] uppercase">Furniture</span>
      )}
    </span>
  );
}
