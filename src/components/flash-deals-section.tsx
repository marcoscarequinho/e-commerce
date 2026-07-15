"use client";

import { Zap } from "lucide-react";
import { getFlashDeals } from "@/lib/data";
import { useCatalogStore } from "@/lib/catalog-store";
import { ProductCard } from "@/components/product-card";
import { CountdownTimer } from "@/components/countdown-timer";

export function FlashDealsSection() {
  const products = useCatalogStore((state) => state.products);
  const deals = getFlashDeals(products);
  if (deals.length === 0) return null;
  const earliestEnd = deals
    .map((d) => d.flashDealEndsAt)
    .filter((d): d is string => Boolean(d))
    .sort()[0];

  return (
    <section className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-card to-card p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-full bg-amber-500 text-amber-950">
            <Zap className="size-5" fill="currentColor" />
          </span>
          <div>
            <h2 className="text-lg font-bold sm:text-xl">Ofertas Relâmpago</h2>
            <p className="text-xs text-muted-foreground">Estoque e tempo limitados</p>
          </div>
        </div>
        {earliestEnd && (
          <div className="flex items-center gap-2 text-amber-400">
            <span className="text-xs font-medium text-muted-foreground">Termina em</span>
            <CountdownTimer target={earliestEnd} />
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {deals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
