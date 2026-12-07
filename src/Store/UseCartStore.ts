import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartState } from '../Types/Cart';
import type { Product } from '../Types/Product';

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),

      addToCart: (product: Product) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((item) => item.product.id === product.id);

        if (existingItem) {
          set({
            items: currentItems.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({
            items: [...currentItems, { product, quantity: 1 }],
          });
        }
      },

      removeFromCart: (productId: number) => {
        set({
          items: get().items.filter((item) => item.product.id !== productId),
        });
      },

      increaseQuantity: (productId: number) => {
        set({
          items: get().items.map((item) =>
            item.product.id === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        });
      },

      decreaseQuantity: (productId: number) => {
        const currentItems = get().items;
        const targetItem = currentItems.find((item) => item.product.id === productId);

        if (!targetItem) return;

        if (targetItem.quantity <= 1) {
          set({
            items: currentItems.filter((item) => item.product.id !== productId),
          });
        } else {
          set({
            items: currentItems.map((item) =>
              item.product.id === productId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            ),
          });
        }
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () =>
        get().items.reduce((total, item) => total + item.quantity, 0),

      getSubtotal: () =>
        Number(
          get()
            .items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
            .toFixed(2)
        ),
    }),
    {
      name: 'quickstore-cart-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
);