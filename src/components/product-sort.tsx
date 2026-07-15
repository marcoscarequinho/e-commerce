"use client";

import { useQueryParams } from "@/hooks/use-query-params";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const OPTIONS = [
  { value: "relevancia", label: "Relevância" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
  { value: "vendidos", label: "Mais vendidos" },
  { value: "lancamentos", label: "Lançamentos" },
  { value: "avaliacao", label: "Melhor avaliados" },
];

export function ProductSort() {
  const { searchParams, setParam } = useQueryParams();
  const current = searchParams.get("ordenar") ?? "relevancia";

  return (
    <Select value={current} onValueChange={(value) => setParam("ordenar", value === "relevancia" ? null : value)}>
      <SelectTrigger className="h-9 w-[190px] border-white/10 bg-secondary/60 text-sm">
        <SelectValue placeholder="Ordenar por" />
      </SelectTrigger>
      <SelectContent>
        {OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
