import { create } from "zustand";
import type { AmigurumiProduct } from "@/types/product";

export interface CartItem {
  product: AmigurumiProduct;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  shippingCost: number;
  shippingCep: string;
  shippingLabel: string;
  addItem: (product: AmigurumiProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setShippingCost: (cost: number, cep: string, label: string) => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  isOpen: false,
  shippingCost: 0,
  shippingCep: "",
  shippingLabel: "",

  addItem: (product, quantity = 1) =>
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          ),
        };
      }
      return { items: [...state.items, { product, quantity }] };
    }),

  removeItem: (productId) =>
    set((state) => {
      const newItems = state.items.filter((i) => i.product.id !== productId);
      const empty = newItems.length === 0;
      return {
        items: newItems,
        shippingCost: empty ? 0 : state.shippingCost,
        shippingCep: empty ? "" : state.shippingCep,
        shippingLabel: empty ? "" : state.shippingLabel,
      };
    }),

  updateQuantity: (productId, quantity) =>
    set((state) => {
      const newItems =
        quantity <= 0
          ? state.items.filter((i) => i.product.id !== productId)
          : state.items.map((i) =>
              i.product.id === productId ? { ...i, quantity } : i
            );
      const empty = newItems.length === 0;
      return {
        items: newItems,
        shippingCost: empty ? 0 : state.shippingCost,
        shippingCep: empty ? "" : state.shippingCep,
        shippingLabel: empty ? "" : state.shippingLabel,
      };
    }),

  setShippingCost: (cost, cep, label) =>
    set({ shippingCost: cost, shippingCep: cep, shippingLabel: label }),

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
}));

/** "R$ 89,00" → 89.00 */
export function parsePrice(priceStr: string): number {
  return parseFloat(
    priceStr.replace(/R\$\s*/, "").replace(/\./g, "").replace(",", ".")
  );
}

export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
