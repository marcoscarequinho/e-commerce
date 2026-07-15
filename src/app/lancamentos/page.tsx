"use client";

import { Sparkles } from "lucide-react";
import { getNewArrivals } from "@/lib/data";
import { useCatalogStore } from "@/lib/catalog-store";
import { ProductCard } from "@/components/product-card";

export default function LancamentosPage() {
  const products = useCatalogStore((state) => state.products);
  const items = getNewArrivals(products);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-2.5">
        <span className="flex size-10 items-center justify-center rounded-full bg-brand text-brand-foreground">
          <Sparkles className="size-5" />
        </span>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Lançamentos</h1>
          <p className="text-sm text-muted-foreground">{items.length} novidades acabaram de chegar</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
