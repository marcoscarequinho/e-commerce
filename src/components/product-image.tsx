"use client";

import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

const GRADIENTS = [
  "from-blue-500/25 via-slate-900 to-slate-950",
  "from-violet-500/25 via-slate-900 to-slate-950",
  "from-cyan-500/25 via-slate-900 to-slate-950",
  "from-emerald-500/25 via-slate-900 to-slate-950",
  "from-pink-500/25 via-slate-900 to-slate-950",
  "from-amber-500/25 via-slate-900 to-slate-950",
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
  const iconName = (categoryInfo?.icon ?? "Package") as keyof typeof Icons;
  const Icon = (Icons[iconName] as LucideIcon) ?? Icons.Package;
  const gradient = GRADIENTS[hashString(seed) % GRADIENTS.length];

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br bg-grid",
        gradient,
        className
      )}
    >
      <Icon className={cn("text-white/25", iconClassName ?? "size-16")} strokeWidth={1.25} />
    </div>
  );
}
