"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem } from "@/lib/types";

export const MAX_QUANTITY = 10;

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  hasHydrated: boolean;
  addItem: (item: Omit<CartItem, "key" | "quantity">, quantity?: number) => void;
  removeItem: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  setHasHydrated: (value: boolean) => void;
}

const clamp = (value: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.round(value)));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      hasHydrated: false,
      addItem: (item, quantity = 1) =>
        set((state) => {
          const key = `${item.productId}:${item.colorId}`;
          const existing = state.items.find((line) => line.key === key);
          if (existing) {
            return {
              items: state.items.map((line) =>
                line.key === key ? { ...line, quantity: clamp(line.quantity + quantity) } : line,
              ),
            };
          }
          return { items: [...state.items, { ...item, key, quantity: clamp(quantity) }] };
        }),
      removeItem: (key) => set((state) => ({ items: state.items.filter((line) => line.key !== key) })),
      setQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items.map((line) => (line.key === key ? { ...line, quantity: clamp(quantity) } : line)),
        })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "mg-furniture-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Only the cart lines are persisted; UI state always starts closed.
      partialize: (state) => ({ items: state.items }),
      // Rehydrate manually after mount so server and client markup match.
      skipHydration: true,
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);

export function selectCount(state: CartState): number {
  return state.items.reduce((sum, line) => sum + line.quantity, 0);
}

export function selectSubtotal(state: CartState): number {
  return state.items.reduce((sum, line) => sum + line.price * line.quantity, 0);
}
