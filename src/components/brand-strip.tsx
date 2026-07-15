import { brands } from "@/lib/data";

export function BrandStrip() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-2xl border border-white/10 bg-card px-6 py-6 sm:justify-between">
      {brands.slice(0, 8).map((brand) => (
        <span
          key={brand.slug}
          className="text-sm font-semibold uppercase tracking-wide text-muted-foreground/70 transition hover:text-foreground"
        >
          {brand.name}
        </span>
      ))}
    </div>
  );
}
