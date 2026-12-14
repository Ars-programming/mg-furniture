"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const messages = [
  "Complimentary white-glove delivery on orders over $2,500",
  "The Winter Edit: up to 20% off selected pieces",
  "Every piece made to order in our European workshops",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % messages.length), 5000);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="relative z-50 bg-espresso text-ivory">
      <div className="container-luxe flex h-9 items-center justify-center overflow-hidden" aria-live="off">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="truncate text-center text-[0.625rem] font-medium tracking-[0.2em] uppercase sm:text-[0.6875rem]"
          >
            {messages[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
