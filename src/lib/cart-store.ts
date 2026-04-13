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
  addItem: (product: AmigurumiProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setShippingCost: (cost: number, cep: string) => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  isOpen: false,
  shippingCost: 0,
  shippingCep: "",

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
      return {
        items: newItems,
        // Zera o frete ao esvaziar o carrinho completamente
        shippingCost: newItems.length === 0 ? 0 : state.shippingCost,
        shippingCep: newItems.length === 0 ? "" : state.shippingCep,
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
      return {
        items: newItems,
        shippingCost: newItems.length === 0 ? 0 : state.shippingCost,
        shippingCep: newItems.length === 0 ? "" : state.shippingCep,
      };
    }),

  setShippingCost: (cost, cep) => set({ shippingCost: cost, shippingCep: cep }),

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
