"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { img } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function Campaign() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["-10%", "10%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="campaign-title"
      className="grain relative isolate flex min-h-[640px] items-end overflow-hidden bg-espresso text-ivory sm:min-h-[85vh]"
    >
      <motion.div className="absolute inset-x-0 -top-[15%] -bottom-[15%] -z-10" style={{ y }}>
        <Image
          src={img.campaign}
          alt="A wide lounge beneath timber beams, with a low sectional sofa and a glazed garden wall"
          fill
          sizes="100vw"
          quality={85}
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-espresso/35" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(41_35_31/0.75)_0%,rgb(41_35_31/0)_65%)]" />

      <div className="container-luxe w-full py-16 sm:py-24">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow mb-6 text-ivory/75">Campaign · The Winter Edit</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="campaign-title" className="display text-[3rem] leading-[0.95] sm:text-7xl lg:text-[6.5rem]">
              Warmth, <br />
              <em className="font-light">by design</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-[0.95rem] leading-relaxed text-ivory/80">
              Timber beams, low light and deep upholstery. A season of pieces made for gathering in, now with up
              to 20% off selected designs.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/shop?view=sale" variant="light">
                Shop the Winter Edit
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
