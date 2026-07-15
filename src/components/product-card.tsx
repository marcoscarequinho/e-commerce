"use client";

import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import { useStore } from "@/lib/store";
import { useMounted } from "@/hooks/use-mounted";
import { ProductImage } from "@/components/product-image";
import { StarRating } from "@/components/star-rating";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const mounted = useMounted();
  const wishlisted = mounted && wishlist.includes(product.id);

  const discountPct = product.originalPrice
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-card transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_12px_30px_-12px_rgba(59,130,246,0.35)]">
      <Link href={`/produtos/${product.slug}`} className="relative block aspect-square overflow-hidden">
        <ProductImage
          category={product.category}
          seed={product.id}
          className="size-full transition duration-300 group-hover:scale-105"
          iconClassName="size-14"
        />
        <div className="absolute left-2 top-2 flex flex-col gap-1.5">
          {discountPct && (
            <span className="rounded-md bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground">
              -{discountPct}%
            </span>
          )}
          {product.isNew && (
            <span className="rounded-md bg-neon px-2 py-0.5 text-xs font-semibold text-neon-foreground">
              Novo
            </span>
          )}
          {product.isFlashDeal && (
            <span className="rounded-md bg-amber-500 px-2 py-0.5 text-xs font-semibold text-amber-950">
              Relâmpago
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
            toast.success(wishlisted ? "Removido dos favoritos" : "Adicionado aos favoritos");
          }}
          aria-label="Favoritar"
          className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
        >
          <Heart className={cn("size-4", wishlisted && "fill-brand text-brand")} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{product.brand}</p>
        <Link href={`/produtos/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-10 text-sm font-medium text-foreground hover:text-brand">
            {product.name}
          </h3>
        </Link>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />

        <div className="mt-1 flex-1">
          {product.originalPrice && (
            <p className="text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</p>
          )}
          <p className="text-lg font-bold text-foreground">{formatPrice(product.price)}</p>
          <p className="text-xs text-muted-foreground">
            ou {product.installments}x de {formatPrice(product.price / product.installments)}
          </p>
        </div>

        <Button
          onClick={() => {
            addToCart(product.id);
            toast.success("Adicionado ao carrinho", { description: product.name });
          }}
          className="mt-2 w-full gap-2"
          size="sm"
        >
          <ShoppingCart className="size-4" />
          Adicionar
        </Button>
      </div>
    </div>
  );
}
