import { beforeEach, describe, expect, it, vi } from "vitest";

// In-memory localStorage for the persist middleware.
const memory = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => memory.get(key) ?? null,
  setItem: (key: string, value: string) => void memory.set(key, value),
  removeItem: (key: string) => void memory.delete(key),
});

const { useCart, selectCount, selectSubtotal, MAX_QUANTITY } = await import("@/store/cart");

const line = {
  productId: "mg-001",
  slug: "arden-three-seat-sofa",
  name: "Arden Three-Seat Sofa",
  colorId: "forest-velvet",
  colorName: "Forest Velvet",
  image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
  price: 4890,
};

beforeEach(() => {
  memory.clear();
  useCart.setState({ items: [], isOpen: false });
});

describe("cart store", () => {
  it("adds items and merges the same product and finish", () => {
    useCart.getState().addItem(line);
    useCart.getState().addItem(line, 2);
    const { items } = useCart.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(3);
  });

  it("keeps different finishes as separate lines", () => {
    useCart.getState().addItem(line);
    useCart.getState().addItem({ ...line, colorId: "stone-linen", colorName: "Stone Linen" });
    expect(useCart.getState().items).toHaveLength(2);
  });

  it("clamps quantities between 1 and the maximum", () => {
    useCart.getState().addItem(line, 50);
    const key = useCart.getState().items[0].key;
    expect(useCart.getState().items[0].quantity).toBe(MAX_QUANTITY);
    useCart.getState().setQuantity(key, 0);
    expect(useCart.getState().items[0].quantity).toBe(1);
  });

  it("calculates count and subtotal", () => {
    useCart.getState().addItem(line, 2);
    useCart.getState().addItem({ ...line, productId: "mg-015", colorId: "walnut", price: 690 });
    expect(selectCount(useCart.getState())).toBe(3);
    expect(selectSubtotal(useCart.getState())).toBe(2 * 4890 + 690);
  });

  it("removes lines and clears the cart", () => {
    useCart.getState().addItem(line);
    useCart.getState().addItem({ ...line, colorId: "stone-linen" });
    useCart.getState().removeItem(useCart.getState().items[0].key);
    expect(useCart.getState().items).toHaveLength(1);
    useCart.getState().clear();
    expect(useCart.getState().items).toHaveLength(0);
  });

  it("persists only cart lines, never UI state", () => {
    useCart.getState().addItem(line);
    useCart.getState().open();
    const saved = JSON.parse(memory.get("mg-furniture-cart")!);
    expect(saved.state).toEqual({ items: useCart.getState().items });
    expect(saved.state.isOpen).toBeUndefined();
  });

  it("restores a saved cart on rehydrate", async () => {
    memory.set(
      "mg-furniture-cart",
      JSON.stringify({ state: { items: [{ ...line, key: "mg-001:forest-velvet", quantity: 4 }] }, version: 1 }),
    );
    await useCart.persist.rehydrate();
    expect(selectCount(useCart.getState())).toBe(4);
    expect(useCart.getState().hasHydrated).toBe(true);
  });
});
