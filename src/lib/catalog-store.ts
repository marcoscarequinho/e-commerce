import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products as seedProducts } from "@/lib/data";
import type { Product } from "@/lib/types";

type CatalogState = {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetCatalog: () => void;
};

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set) => ({
      products: seedProducts,
      addProduct: (product) => set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (id, patch) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({ products: state.products.filter((p) => p.id !== id) })),
      resetCatalog: () => set({ products: seedProducts }),
    }),
    { name: "voltix-catalog" }
  )
);

const DIACRITICS_REGEX = /[̀-ͯ]/g;

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(DIACRITICS_REGEX, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function createEmptyProduct(): Product {
  return {
    id: `p-${Date.now()}`,
    slug: "",
    name: "",
    category: "smartphones",
    brand: "voltix",
    price: 0,
    installments: 1,
    images: ["1", "2"],
    rating: 0,
    reviewCount: 0,
    reviews: [],
    stock: 0,
    shortDescription: "",
    description: "",
    specs: [],
  };
}
