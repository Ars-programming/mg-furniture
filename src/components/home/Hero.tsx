"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { img } from "@/data/images";
import { ButtonLink } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.3, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduceMotion ? 1 : 0]);

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative -mt-16 h-[100svh] min-h-[620px] overflow-hidden bg-espresso text-ivory lg:-mt-[76px] lg:min-h-[720px]"
    >
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease }}
        >
          <Image
            src={img.hero}
            alt="A warm living room with a grey sofa, leather stools and a low walnut table beneath a clerestory window"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover object-[60%_center]"
          />
        </motion.div>
      </motion.div>
      {/* Legibility scrim: darkens the lower third where the headline sits. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(41_35_31/0.45)_0%,rgb(41_35_31/0.05)_30%,rgb(41_35_31/0.15)_55%,rgb(41_35_31/0.7)_100%)]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-luxe relative flex h-full flex-col justify-end pb-14 sm:pb-16 lg:pb-20"
      >
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              className="eyebrow mb-6 text-ivory/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Autumn / Winter 2026 Collection
            </motion.p>
            <h1 className="display text-[3.4rem] leading-[0.92] xs:text-[4rem] sm:text-[5.5rem] lg:text-[7.4rem] xl:text-[8.6rem]">
              <Line delay={0.35}>The art of</Line>
              <Line delay={0.5}>
                <em className="font-light">living slowly</em>
              </Line>
            </h1>
          </div>
          <motion.div
            className="lg:col-span-4 lg:pb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease }}
          >
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-ivory/85">
              Architectural furniture in solid walnut, oak and natural textiles, made by hand to be lived with
              for generations.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/shop" variant="light">
                Explore the collection
              </ButtonLink>
              <Link
                href="/about"
                className="link-underline text-[0.72rem] font-semibold tracking-[0.22em] uppercase"
              >
                Our story
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 hidden items-center justify-between border-t border-ivory/20 pt-5 text-[0.65rem] tracking-[0.2em] text-ivory/70 uppercase sm:flex">
          <span>Pictured: Arden Three-Seat Sofa in Stone Linen</span>
          <span className="flex items-center gap-2">
            Scroll
            <ArrowDown className="size-3 animate-bounce motion-reduce:animate-none" strokeWidth={1.5} />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
