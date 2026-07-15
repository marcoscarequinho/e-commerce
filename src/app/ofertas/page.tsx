"use client";

import { Zap } from "lucide-react";
import { getDeals } from "@/lib/data";
import { useCatalogStore } from "@/lib/catalog-store";
import { ProductCard } from "@/components/product-card";

export default function OfertasPage() {
  const products = useCatalogStore((state) => state.products);
  const deals = getDeals(products);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-2.5">
        <span className="flex size-10 items-center justify-center rounded-full bg-neon text-neon-foreground">
          <Zap className="size-5" fill="currentColor" />
        </span>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Ofertas e Promoções</h1>
          <p className="text-sm text-muted-foreground">{deals.length} produtos com desconto especial</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
        {deals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
