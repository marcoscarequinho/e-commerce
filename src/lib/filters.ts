import { products } from "@/lib/data";
import type { Product } from "@/lib/types";

export type ProductFilters = {
  categoria?: string;
  marca?: string;
  precoMin?: string;
  precoMax?: string;
  avaliacao?: string;
  ordenar?: string;
  busca?: string;
};

export function filterAndSortProducts(filters: ProductFilters): Product[] {
  let result = [...products];

  if (filters.categoria) {
    result = result.filter((p) => p.category === filters.categoria);
  }

  if (filters.marca) {
    const brands = filters.marca.split(",").filter(Boolean);
    if (brands.length > 0) {
      result = result.filter((p) => brands.includes(p.brand));
    }
  }

  if (filters.precoMin) {
    const min = Number(filters.precoMin);
    if (!Number.isNaN(min)) result = result.filter((p) => p.price >= min);
  }

  if (filters.precoMax) {
    const max = Number(filters.precoMax);
    if (!Number.isNaN(max)) result = result.filter((p) => p.price <= max);
  }

  if (filters.avaliacao) {
    const min = Number(filters.avaliacao);
    if (!Number.isNaN(min)) result = result.filter((p) => p.rating >= min);
  }

  if (filters.busca) {
    const q = filters.busca.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }
  }

  switch (filters.ordenar) {
    case "menor-preco":
      result.sort((a, b) => a.price - b.price);
      break;
    case "maior-preco":
      result.sort((a, b) => b.price - a.price);
      break;
    case "vendidos":
      result.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewCount - a.reviewCount);
      break;
    case "lancamentos":
      result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      break;
    case "avaliacao":
      result.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return result;
}
