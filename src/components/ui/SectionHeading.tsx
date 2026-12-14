import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
}

export function SectionHeading({ eyebrow, title, intro, align = "left", className, action }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p className="eyebrow mb-5 text-walnut">{eyebrow}</p>
        <h2 className="display text-[2.6rem] sm:text-5xl lg:text-[4.25rem]">{title}</h2>
        {intro && <p className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-espresso/70">{intro}</p>}
      </Reveal>
      {action && <Reveal delay={0.15}>{action}</Reveal>}
    </div>
  );
}
