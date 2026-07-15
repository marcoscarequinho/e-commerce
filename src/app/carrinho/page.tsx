"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/data";
import { useCartDetails, useStore } from "@/lib/store";
import { useMounted } from "@/hooks/use-mounted";
import { ProductImage } from "@/components/product-image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const VALID_COUPONS: Record<string, number> = {
  VOLTIX10: 0.1,
  BEMVINDO: 0.05,
};

export default function CartPage() {
  const mounted = useMounted();
  const items = useCartDetails();
  const setQuantity = useStore((state) => state.setQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = coupon ? subtotal * VALID_COUPONS[coupon] : 0;
  const shipping = subtotal > 299 || subtotal === 0 ? 0 : 24.9;
  const total = subtotal - discount + shipping;

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-24 text-center">
        <ShoppingBag className="size-12 text-muted-foreground" />
        <h1 className="text-xl font-bold">Seu carrinho está vazio</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Explore nossas categorias e encontre o que você precisa em tecnologia.
        </p>
        <Button render={<Link href="/produtos" />} className="mt-2">
          Continuar comprando
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Meu carrinho</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex gap-4 rounded-2xl border border-white/10 bg-card p-4"
            >
              <Link href={`/produtos/${product.slug}`} className="shrink-0">
                <ProductImage
                  category={product.category}
                  seed={product.id}
                  className="size-20 rounded-xl sm:size-24"
                  iconClassName="size-9"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`/produtos/${product.slug}`} className="text-sm font-medium hover:text-brand sm:text-base">
                      {product.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{product.brand}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    aria-label="Remover item"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-white/10">
                    <button
                      onClick={() => setQuantity(product.id, quantity - 1)}
                      className="flex size-8 items-center justify-center text-muted-foreground hover:text-foreground"
                      aria-label="Diminuir quantidade"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(product.id, quantity + 1)}
                      className="flex size-8 items-center justify-center text-muted-foreground hover:text-foreground"
                      aria-label="Aumentar quantidade"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <p className="font-bold">{formatPrice(product.price * quantity)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit space-y-4 rounded-2xl border border-white/10 bg-card p-5">
          <h2 className="text-lg font-bold">Resumo do pedido</h2>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Cupom de desconto"
                className="h-10 border-white/10 bg-secondary/60 pl-9 text-sm"
              />
            </div>
            <Button
              variant="secondary"
              onClick={() => {
                if (VALID_COUPONS[couponInput]) {
                  setCoupon(couponInput);
                  toast.success("Cupom aplicado com sucesso!");
                } else {
                  toast.error("Cupom inválido");
                }
              }}
            >
              Aplicar
            </Button>
          </div>
          {coupon && (
            <p className="text-xs text-neon">
              Cupom {coupon} aplicado: -{(VALID_COUPONS[coupon] * 100).toFixed(0)}%
            </p>
          )}

          <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-neon">
                <span>Desconto</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-muted-foreground">
              <span>Frete</span>
              <span>{shipping === 0 ? "Grátis" : formatPrice(shipping)}</span>
            </div>
          </div>

          <div className="flex justify-between border-t border-white/10 pt-4 text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <Button render={<Link href="/checkout" />} size="lg" className="w-full glow-brand">
            Finalizar compra
          </Button>
          <Button render={<Link href="/produtos" />} variant="ghost" className="w-full">
            Continuar comprando
          </Button>
        </div>
      </div>
    </div>
  );
}
