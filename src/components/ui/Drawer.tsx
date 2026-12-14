"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useDialog } from "@/hooks/useDialog";
import { cn } from "@/lib/cn";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: "left" | "right";
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  headerExtra?: ReactNode;
}

export function Drawer({ open, onClose, title, side = "right", children, footer, className, headerExtra }: DrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <DrawerPanel onClose={onClose} title={title} side={side} footer={footer} className={className} headerExtra={headerExtra}>
          {children}
        </DrawerPanel>
      )}
    </AnimatePresence>
  );
}

function DrawerPanel({ onClose, title, side, children, footer, className, headerExtra }: Omit<DrawerProps, "open">) {
  const ref = useDialog<HTMLDivElement>(true, onClose);
  const offset = side === "right" ? "100%" : "-100%";

  return (
    <div className="fixed inset-0 z-[60]">
      <motion.div
        className="absolute inset-0 bg-espresso/40 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "absolute top-0 flex h-full w-full max-w-[460px] flex-col bg-ivory shadow-panel",
          side === "right" ? "right-0" : "left-0",
          className,
        )}
        initial={{ x: offset }}
        animate={{ x: 0 }}
        exit={{ x: offset }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:px-8 lg:h-[76px]">
          <div className="flex items-baseline gap-3">
            <h2 className="eyebrow">{title}</h2>
            {headerExtra}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 grid size-10 place-items-center transition-transform duration-500 ease-luxe hover:rotate-90"
            aria-label={`Close ${title.toLowerCase()}`}
          >
            <X className="size-5" strokeWidth={1.25} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <div className="shrink-0 border-t border-line">{footer}</div>}
      </motion.div>
    </div>
  );
}
