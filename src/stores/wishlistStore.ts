import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { IProduct } from '@/types';

interface WishlistState {
  items: IProduct[];
  toggle: (product: IProduct) => void;
  isWishlisted: (productId: string) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      toggle: (product) => {
        const items = get().items;
        const exists = items.find((i) => i._id === product._id);
        if (exists) {
          set({ items: items.filter((i) => i._id !== product._id) });
        } else {
          set({ items: [...items, product] });
        }
      },

      isWishlisted: (productId) => get().items.some((i) => i._id === productId),
      clear: () => set({ items: [] }),
    }),
    { name: 'wishlist-storage' },
  ),
);
