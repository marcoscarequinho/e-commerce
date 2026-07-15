"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { formatPrice } from "@/lib/data";
import { useCatalogStore } from "@/lib/catalog-store";
import { Input } from "@/components/ui/input";
import { ProductImage } from "@/components/product-image";
import { cn } from "@/lib/utils";

export function SearchBar({ className }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const products = useCatalogStore((state) => state.products);

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.trim().toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5);
  }, [query, products]);

  function submit(term: string) {
    const value = term.trim();
    if (!value) return;
    setOpen(false);
    router.push(`/produtos?busca=${encodeURIComponent(value)}`);
  }

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
        className="relative"
      >
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Buscar smartphones, notebooks, fones..."
          className="h-11 rounded-full border-border bg-secondary/60 pl-9 pr-9 text-sm focus-visible:ring-primary"
        />
        {query && (
          <button
            type="button"
            aria-label="Limpar busca"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </form>

      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-xl border border-border bg-popover shadow-2xl">
          {suggestions.map((product) => (
            <Link
              key={product.id}
              href={`/produtos/${product.slug}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 border-b border-border p-3 last:border-b-0 hover:bg-accent"
            >
              <ProductImage
                category={product.category}
                seed={product.id}
                className="size-12 shrink-0 rounded-lg"
                iconClassName="size-6"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                <p className="text-sm font-semibold text-brand">{formatPrice(product.price)}</p>
              </div>
            </Link>
          ))}
          <button
            onMouseDown={() => submit(query)}
            className="w-full bg-accent/50 p-2.5 text-center text-xs font-medium text-brand hover:bg-accent"
          >
            Ver todos os resultados para &ldquo;{query}&rdquo;
          </button>
        </div>
      )}
    </div>
  );
}
