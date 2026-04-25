import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "../types";

interface CartStore {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  isOpen: boolean;

  addItem: (item: CartItem & { restaurantName?: string }) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;

  cartTotal: () => number;
  cartCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      restaurantName: null,
      isOpen: false,

      addItem: (item: CartItem & { restaurantName?: string }) => {
        const { items, restaurantId } = get();

        // If adding from a different restaurant, clear cart first
        if (restaurantId && restaurantId !== item.restaurantId) {
          set({
            items: [{ ...item, quantity: 1 }],
            restaurantId: item.restaurantId,
            restaurantName: item.restaurantName ?? null,
          });
          return;
        }

        const existing = items.find((i) => i.itemId === item.itemId);
        if (existing) {
          set({
            items: items.map((i) =>
              i.itemId === item.itemId ? { ...i, quantity: i.quantity + 1 } : i,
            ),
          });
        } else {
          set({
            items: [...items, { ...item, quantity: 1 }],
            restaurantId: item.restaurantId,
            restaurantName: item.restaurantName ?? null,
          });
        }
      },

      removeItem: (itemId: string) => {
        const { items } = get();
        const updated = items.filter((i) => i.itemId !== itemId);
        set({
          items: updated,
          restaurantId: updated.length ? get().restaurantId : null,
        });
      },

      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.itemId === itemId ? { ...i, quantity } : i,
          ),
        });
      },

      clearCart: () =>
        set({ items: [], restaurantId: null, restaurantName: null }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

      cartTotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      cartCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: "mealmesh-cart",
      partialize: (state) => ({
        items: state.items,
        restaurantId: state.restaurantId,
        restaurantName: state.restaurantName,
      }),
    },
  ),
);
