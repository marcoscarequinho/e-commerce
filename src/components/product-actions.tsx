"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { useStore } from "@/lib/store";
import { useMounted } from "@/hooks/use-mounted";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState(product.colors?.[0]);
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const mounted = useMounted();
  const wishlisted = mounted && wishlist.includes(product.id);
  const router = useRouter();

  return (
    <div className="space-y-5">
      {product.colors && (
        <div>
          <p className="mb-2 text-sm font-medium">Cor: <span className="text-muted-foreground">{color}</span></p>
          <div className="flex gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                  color === c ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-muted-foreground hover:border-white/25"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        <p className="text-sm font-medium">Quantidade</p>
        <div className="flex items-center rounded-full border border-white/10">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex size-9 items-center justify-center text-muted-foreground hover:text-foreground"
            aria-label="Diminuir quantidade"
          >
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="flex size-9 items-center justify-center text-muted-foreground hover:text-foreground"
            aria-label="Aumentar quantidade"
          >
            <Plus className="size-4" />
          </button>
        </div>
        <span className="text-xs text-muted-foreground">{product.stock} disponíveis</span>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Button
          size="lg"
          className="flex-1 gap-2 glow-brand"
          onClick={() => {
            addToCart(product.id, quantity);
            router.push("/carrinho");
          }}
        >
          Comprar agora
        </Button>
        <Button
          size="lg"
          variant="secondary"
          className="flex-1 gap-2"
          onClick={() => {
            addToCart(product.id, quantity);
            toast.success("Adicionado ao carrinho", { description: product.name });
          }}
        >
          <ShoppingCart className="size-4" /> Adicionar ao carrinho
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-white/10 px-4"
          aria-label="Favoritar"
          onClick={() => {
            toggleWishlist(product.id);
            toast.success(wishlisted ? "Removido dos favoritos" : "Adicionado aos favoritos");
          }}
        >
          <Heart className={cn("size-5", wishlisted && "fill-brand text-brand")} />
        </Button>
      </div>
    </div>
  );
}
