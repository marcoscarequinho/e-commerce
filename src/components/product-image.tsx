"use client";

import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { categories } from "@/lib/data";
import { CATEGORY_ILLUSTRATIONS } from "@/components/product-illustrations";
import { cn } from "@/lib/utils";

const GRADIENTS = [
  "from-blue-600 via-blue-900 to-slate-950",
  "from-violet-600 via-violet-900 to-slate-950",
  "from-cyan-600 via-cyan-900 to-slate-950",
  "from-emerald-600 via-emerald-900 to-slate-950",
  "from-pink-600 via-pink-900 to-slate-950",
  "from-amber-600 via-amber-900 to-slate-950",
];

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function ProductImage({
  category,
  seed,
  className,
  iconClassName,
}: {
  category: string;
  seed: string;
  className?: string;
  iconClassName?: string;
}) {
  const categoryInfo = categories.find((c) => c.slug === category);
  const Illustration = CATEGORY_ILLUSTRATIONS[category];
  const iconName = (categoryInfo?.icon ?? "Package") as keyof typeof Icons;
  const Icon = (Icons[iconName] as LucideIcon) ?? Icons.Package;
  const gradient = GRADIENTS[hashString(seed) % GRADIENTS.length];

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-linear-to-br",
        gradient,
        className
      )}
    >
      <div aria-hidden className="absolute inset-0 bg-grid" />
      {Illustration ? (
        <Illustration className={cn("relative drop-shadow-lg", iconClassName ?? "size-16")} />
      ) : (
        <Icon className={cn("relative text-white/80", iconClassName ?? "size-16")} strokeWidth={1.25} />
      )}
    </div>
  );
}
