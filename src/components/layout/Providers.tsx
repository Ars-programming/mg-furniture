"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { useCart } from "@/store/cart";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Restore the saved cart after the first client render so the
    // server-rendered markup and the initial client markup always match.
    void useCart.persist.rehydrate();

    // Keep several open tabs in sync.
    const onStorage = (event: StorageEvent) => {
      if (event.key === useCart.persist.getOptions().name) void useCart.persist.rehydrate();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
