import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useCatalogStore } from "@/lib/catalog-store";
import type { CartItem } from "@/lib/types";

type StoreState = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      addToCart: (productId, quantity = 1) => {
        set((state) => {
          const existing = state.cart.find((item) => item.productId === productId);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { productId, quantity }] };
        });
      },
      removeFromCart: (productId) => {
        set((state) => ({ cart: state.cart.filter((item) => item.productId !== productId) }));
      },
      setQuantity: (productId, quantity) => {
        set((state) => ({
          cart: state.cart
            .map((item) => (item.productId === productId ? { ...item, quantity } : item))
            .filter((item) => item.quantity > 0),
        }));
      },
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (productId) => {
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        }));
      },
      isWishlisted: (productId) => get().wishlist.includes(productId),
    }),
    { name: "voltix-store" }
  )
);

export function useCartDetails() {
  const cart = useStore((state) => state.cart);
  const products = useCatalogStore((state) => state.products);
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { product, quantity: item.quantity };
    })
    .filter((entry): entry is { product: (typeof products)[number]; quantity: number } => entry !== null);
}

export function useCartCount() {
  return useStore((state) => state.cart.reduce((sum, item) => sum + item.quantity, 0));
}

export function useWishlistProducts() {
  const wishlist = useStore((state) => state.wishlist);
  const products = useCatalogStore((state) => state.products);
  return products.filter((p) => wishlist.includes(p.id));
}
