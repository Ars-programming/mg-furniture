"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Truck } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { ButtonLink, Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { formatPrice } from "@/lib/format";
import { MAX_QUANTITY, selectCount, selectSubtotal, useCart } from "@/store/cart";

const FREE_DELIVERY_THRESHOLD = 2500;

export function CartDrawer() {
  const isOpen = useCart((state) => state.isOpen);
  const close = useCart((state) => state.close);
  const items = useCart((state) => state.items);
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);
  const setQuantity = useCart((state) => state.setQuantity);
  const removeItem = useCart((state) => state.removeItem);

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(1, subtotal / FREE_DELIVERY_THRESHOLD);

  return (
    <Drawer
      open={isOpen}
      onClose={close}
      title="Your Cart"
      headerExtra={
        count > 0 ? (
          <span className="text-xs text-taupe tabular-nums">
            {count} {count === 1 ? "item" : "items"}
          </span>
        ) : null
      }
      footer={
        items.length > 0 ? (
          <div className="space-y-5 px-5 py-6 sm:px-8">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-espresso/70">Subtotal</dt>
                <dd className="font-display text-2xl tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-xs text-espresso/60">
                <dt>Delivery</dt>
                <dd>{remaining === 0 ? "Complimentary" : "Calculated at checkout"}</dd>
              </div>
            </dl>
            <Button className="w-full" arrow disabled aria-describedby="checkout-note">
              Checkout
            </Button>
            <p id="checkout-note" className="text-center text-[0.7rem] leading-relaxed text-espresso/55">
              This is a design showcase: checkout and payment are not enabled.
            </p>
            <button
              type="button"
              onClick={close}
              className="link-underline mx-auto block text-[0.7rem] font-semibold tracking-[0.2em] uppercase"
            >
              Continue shopping
            </button>
          </div>
        ) : null
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-8 py-16 text-center">
          <div className="grid size-20 place-items-center rounded-full border border-line-strong">
            <ShoppingBag className="size-7 text-taupe" strokeWidth={1} />
          </div>
          <h3 className="display mt-8 text-4xl">Your cart is empty</h3>
          <p className="mt-4 max-w-[17rem] text-sm leading-relaxed text-espresso/65">
            Pieces you add will wait for you here, even if you close the page.
          </p>
          <div className="mt-10 flex w-full max-w-[17rem] flex-col gap-3">
            <ButtonLink href="/shop" onClick={close}>
              Explore the collection
            </ButtonLink>
            <ButtonLink href="/shop?view=new" onClick={close} variant="outline" arrow={false}>
              See new arrivals
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div>
          <div className="border-b border-line px-5 py-5 sm:px-8">
            <p className="flex items-center gap-2 text-xs text-espresso/75">
              <Truck className="size-4 shrink-0 text-walnut" strokeWidth={1.25} />
              {remaining === 0 ? (
                <span>You qualify for complimentary white-glove delivery.</span>
              ) : (
                <span>
                  Add <strong className="font-semibold tabular-nums">{formatPrice(remaining)}</strong> for
                  complimentary white-glove delivery.
                </span>
              )}
            </p>
            <div className="mt-3 h-px w-full bg-line" aria-hidden>
              <motion.div
                className="h-px origin-left bg-walnut"
                initial={false}
                animate={{ scaleX: progress }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
          <ul className="divide-y divide-line px-5 sm:px-8">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.li
                  key={item.key}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-4 overflow-hidden py-6 sm:gap-5"
                >
                  <Link
                    href={`/shop/${item.slug}?color=${item.colorId}`}
                    onClick={close}
                    className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-sand sm:w-28"
                  >
                    <Image src={item.image} alt={item.name} fill sizes="112px" className="object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/shop/${item.slug}?color=${item.colorId}`}
                          onClick={close}
                          className="font-display text-xl leading-tight hover:text-walnut"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-espresso/60">{item.colorName}</p>
                      </div>
                      <p className="shrink-0 text-sm tabular-nums">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                    <div className="mt-auto flex items-end justify-between pt-4">
                      <QuantitySelector
                        size="sm"
                        value={item.quantity}
                        max={MAX_QUANTITY}
                        onChange={(value) => setQuantity(item.key, value)}
                        label={`Quantity for ${item.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="link-underline text-[0.68rem] tracking-[0.15em] text-espresso/60 uppercase hover:text-espresso"
                      >
                        Remove<span className="sr-only"> {item.name}</span>
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      )}
    </Drawer>
  );
}
