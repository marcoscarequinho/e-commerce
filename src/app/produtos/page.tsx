import { Suspense } from "react";
import { SlidersHorizontal, PackageSearch } from "lucide-react";
import { filterAndSortProducts } from "@/lib/filters";
import { categories } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { ProductFilters } from "@/components/product-filters";
import { ProductSort } from "@/components/product-sort";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

type SearchParams = { [key: string]: string | string[] | undefined };

function normalize(params: SearchParams) {
  const get = (key: string) => {
    const value = params[key];
    return Array.isArray(value) ? value[0] : value;
  };
  return {
    categoria: get("categoria"),
    marca: get("marca"),
    precoMin: get("precoMin"),
    precoMax: get("precoMax"),
    avaliacao: get("avaliacao"),
    ordenar: get("ordenar"),
    busca: get("busca"),
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const resolved = normalize(await searchParams);
  const results = filterAndSortProducts(resolved);
  const activeCategory = categories.find((c) => c.slug === resolved.categoria);

  const title = resolved.busca
    ? `Resultados para "${resolved.busca}"`
    : activeCategory
      ? activeCategory.name
      : "Todos os produtos";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs text-muted-foreground">
          Home / <span className="text-foreground">Produtos</span>
          {activeCategory ? ` / ${activeCategory.name}` : ""}
        </p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{results.length} produtos encontrados</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <Suspense>
          <ProductFilters className="hidden lg:block" />
        </Suspense>

        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <Suspense>
              <Sheet>
                <SheetTrigger
                  render={<Button variant="outline" size="sm" className="gap-2 border-white/10 lg:hidden" />}
                >
                  <SlidersHorizontal className="size-4" /> Filtros
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] overflow-y-auto border-white/10 bg-background">
                  <SheetHeader>
                    <SheetTitle>Filtrar produtos</SheetTitle>
                  </SheetHeader>
                  <ProductFilters className="px-4 pb-6" />
                </SheetContent>
              </Sheet>
            </Suspense>
            <div className="ml-auto">
              <Suspense>
                <ProductSort />
              </Suspense>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-card py-20 text-center">
              <PackageSearch className="size-10 text-muted-foreground" />
              <p className="font-medium">Nenhum produto encontrado</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                Tente ajustar os filtros ou buscar por outro termo.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
