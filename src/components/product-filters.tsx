"use client";

import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { X } from "lucide-react";
import { categories, brands } from "@/lib/data";
import { useQueryParams } from "@/hooks/use-query-params";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { StarRating } from "@/components/star-rating";
import { cn } from "@/lib/utils";

const PRICE_PRESETS = [
  { label: "Até R$ 100", min: "", max: "100" },
  { label: "R$ 100 - R$ 500", min: "100", max: "500" },
  { label: "R$ 500 - R$ 1.500", min: "500", max: "1500" },
  { label: "Acima de R$ 1.500", min: "1500", max: "" },
];

export function ProductFilters({ className }: { className?: string }) {
  const { searchParams, setParam, toggleListParam, clearAll } = useQueryParams();

  const activeCategory = searchParams.get("categoria");
  const activeBrands = searchParams.get("marca")?.split(",").filter(Boolean) ?? [];
  const activeMin = searchParams.get("precoMin") ?? "";
  const activeMax = searchParams.get("precoMax") ?? "";
  const activeRating = searchParams.get("avaliacao");
  const hasFilters = [...searchParams.keys()].some((k) => k !== "ordenar" && k !== "busca");

  return (
    <aside className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Filtros</h2>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" /> Limpar tudo
          </button>
        )}
      </div>

      <FilterGroup title="Categoria">
        <div className="space-y-1.5">
          {categories.map((category) => {
            const Icon = (Icons[category.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Package;
            const active = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                onClick={() => setParam("categoria", active ? null : category.slug)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition",
                  active ? "bg-brand/15 text-brand" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{category.name}</span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <Separator />

      <FilterGroup title="Marca">
        <div className="space-y-2.5">
          {brands.map((brand) => (
            <label key={brand.slug} className="flex items-center gap-2.5 text-sm">
              <Checkbox
                checked={activeBrands.includes(brand.slug)}
                onCheckedChange={() => toggleListParam("marca", brand.slug)}
              />
              {brand.name}
            </label>
          ))}
        </div>
      </FilterGroup>

      <Separator />

      <FilterGroup title="Faixa de preço">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="Mín"
              defaultValue={activeMin}
              onBlur={(e) => setParam("precoMin", e.target.value || null)}
              className="h-9 border-white/10 bg-secondary/60 text-sm"
            />
            <span className="text-muted-foreground">-</span>
            <Input
              type="number"
              placeholder="Máx"
              defaultValue={activeMax}
              onBlur={(e) => setParam("precoMax", e.target.value || null)}
              className="h-9 border-white/10 bg-secondary/60 text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRICE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => {
                  setParam("precoMin", preset.min || null);
                  setParam("precoMax", preset.max || null);
                }}
                className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-muted-foreground hover:border-brand/40 hover:text-foreground"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </FilterGroup>

      <Separator />

      <FilterGroup title="Avaliação">
        <div className="space-y-1.5">
          {[4, 3, 2].map((value) => (
            <button
              key={value}
              onClick={() => setParam("avaliacao", activeRating === String(value) ? null : String(value))}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition",
                activeRating === String(value)
                  ? "bg-brand/15 text-brand"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
            >
              <StarRating rating={value} />
              <span className="text-xs">e acima</span>
            </button>
          ))}
        </div>
      </FilterGroup>
    </aside>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-2.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </Label>
      {children}
    </div>
  );
}
