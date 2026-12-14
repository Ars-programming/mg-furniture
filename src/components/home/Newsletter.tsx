"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { img } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const inputId = useId();
  const errorId = useId();

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubscribed(true);
  };

  return (
    <section aria-labelledby="newsletter-title" className="bg-ivory pb-24 sm:pb-32 lg:pb-40">
      <div className="container-luxe">
        <div className="grid overflow-hidden bg-white lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[560px]">
            <Image
              src={img.shadows}
              alt="Soft window shadows falling across a plaster wall"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-14 sm:px-12 sm:py-20 lg:px-20">
            <Reveal>
              <p className="eyebrow mb-6 text-walnut">The M&amp;G Letter</p>
              <h2 id="newsletter-title" className="display text-[2.6rem] sm:text-5xl lg:text-[3.6rem]">
                Quiet news, <em>beautifully</em> delivered
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-espresso/70">
                New collections, studio stories and private previews of the Winter Edit. Once a month, never more.
              </p>
            </Reveal>

            <div className="mt-10 min-h-[120px]">
              <AnimatePresence mode="wait" initial={false}>
                {subscribed ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-4"
                    role="status"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-espresso text-ivory">
                      <Check className="size-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-display text-2xl">Thank you for subscribing.</p>
                      <p className="mt-1 text-sm text-espresso/65">
                        Your first letter will arrive at {email.trim()} with the next collection.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
                    <label htmlFor={inputId} className="eyebrow mb-3 block text-stone">
                      Email address
                    </label>
                    <div className="flex items-center border-b border-espresso focus-within:border-walnut">
                      <input
                        id={inputId}
                        type="email"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="you@example.com"
                        autoComplete="email"
                        aria-invalid={error ? true : undefined}
                        aria-describedby={error ? errorId : undefined}
                        className="min-w-0 flex-1 bg-transparent py-4 text-base outline-none placeholder:text-taupe"
                      />
                      <button
                        type="submit"
                        className="group flex shrink-0 items-center gap-2 py-4 pl-4 text-[0.7rem] font-semibold tracking-[0.2em] uppercase"
                      >
                        Subscribe
                        <ArrowRight
                          className="size-3.5 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                          strokeWidth={1.5}
                        />
                      </button>
                    </div>
                    <p id={errorId} className="mt-3 min-h-5 text-xs text-walnut" aria-live="polite">
                      {error}
                    </p>
                    <p className="text-[0.7rem] text-espresso/70">You can unsubscribe at any time.</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
