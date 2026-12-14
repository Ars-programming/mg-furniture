import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "light" | "ghost";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ease-luxe disabled:opacity-50";

const variants: Record<Variant, string> = {
  solid: "bg-espresso text-ivory hover:bg-walnut",
  outline: "border border-espresso/80 text-espresso hover:bg-espresso hover:text-ivory",
  light: "bg-ivory text-espresso hover:bg-white",
  ghost: "px-0 py-2 text-espresso",
};

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-3.5 transition-transform duration-500 ease-luxe group-hover/btn:translate-x-1"
      strokeWidth={1.5}
    />
  );
}

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
}

export function ButtonLink({ variant = "solid", arrow = true, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      <span className={cn(variant === "ghost" && "link-underline pb-1")}>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
  arrow?: boolean;
}

export function Button({ variant = "solid", arrow = false, className, children, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
