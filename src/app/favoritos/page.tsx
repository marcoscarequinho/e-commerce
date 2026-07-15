"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlistProducts } from "@/lib/store";
import { useMounted } from "@/hooks/use-mounted";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

export default function FavoritosPage() {
  const mounted = useMounted();
  const items = useWishlistProducts();

  if (!mounted) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-1 text-2xl font-bold sm:text-3xl">Meus favoritos</h1>
      <p className="mb-6 text-sm text-muted-foreground">{items.length} produtos salvos</p>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-card py-24 text-center">
          <Heart className="size-10 text-muted-foreground" />
          <p className="font-medium">Sua lista de favoritos está vazia</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Toque no coração dos produtos que você amar para encontrá-los rapidamente aqui.
          </p>
          <Button render={<Link href="/produtos" />} className="mt-2">
            Explorar produtos
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
