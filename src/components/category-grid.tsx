import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { categories } from "@/lib/data";

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
      {categories.map((category) => {
        const Icon = (Icons[category.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Package;
        return (
          <Link
            key={category.slug}
            href={`/produtos?categoria=${category.slug}`}
            className="group flex flex-col items-center gap-2.5 rounded-2xl border border-white/10 bg-card p-4 text-center transition hover:-translate-y-1 hover:border-brand/40"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-brand-foreground">
              <Icon className="size-6" />
            </span>
            <span className="text-xs font-medium leading-tight text-foreground sm:text-sm">
              {category.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
