"use client";

import { useState } from "react";
import { Truck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/data";

type Result = { label: string; price: number; days: string };

function estimateShipping(cep: string): Result[] {
  const digits = cep.replace(/\D/g, "");
  const seed = digits ? Number(digits.slice(-1)) : 5;
  return [
    { label: "Entrega padrão", price: seed % 2 === 0 ? 0 : 19.9, days: "5 a 8 dias úteis" },
    { label: "Entrega expressa", price: 34.9, days: "2 a 3 dias úteis" },
  ];
}

export function ShippingCalculator({ freeShipping }: { freeShipping?: boolean }) {
  const [cep, setCep] = useState("");
  const [results, setResults] = useState<Result[] | null>(null);

  return (
    <div className="rounded-xl border border-white/10 bg-secondary/30 p-4">
      <p className="mb-2.5 flex items-center gap-2 text-sm font-medium">
        <Truck className="size-4 text-brand" /> Calcular frete e prazo
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setResults(estimateShipping(cep));
        }}
        className="flex gap-2"
      >
        <Input
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          placeholder="00000-000"
          maxLength={9}
          className="h-9 border-white/10 bg-secondary/60 text-sm"
        />
        <Button type="submit" size="sm" variant="secondary">
          Calcular
        </Button>
      </form>
      {results && (
        <ul className="mt-3 space-y-2 text-sm">
          {results.map((result) => (
            <li key={result.label} className="flex items-center justify-between">
              <span className="text-muted-foreground">
                {result.label} <span className="text-xs">({result.days})</span>
              </span>
              <span className="font-semibold">
                {freeShipping && result.price > 0 && result.label === "Entrega padrão"
                  ? "Grátis"
                  : result.price === 0
                    ? "Grátis"
                    : formatPrice(result.price)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
