"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBestSellers } from "@/lib/data";
import { useCatalogStore } from "@/lib/catalog-store";
import { HeroCarousel } from "@/components/hero-carousel";
import { CategoryGrid } from "@/components/category-grid";
import { FlashDealsSection } from "@/components/flash-deals-section";
import { BrandStrip } from "@/components/brand-strip";
import { NewsletterSection } from "@/components/newsletter-section";
import { TrustBadges } from "@/components/trust-badges";
import { ProductCard } from "@/components/product-card";

export default function Home() {
  const products = useCatalogStore((state) => state.products);
  const bestSellers = getBestSellers(products);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:px-8">
      <HeroCarousel />

      <section>
        <SectionHeading title="Compre por categoria" subtitle="Encontre exatamente o que precisa" />
        <CategoryGrid />
      </section>

      <FlashDealsSection />

      <section>
        <SectionHeading
          title="Mais vendidos"
          subtitle="Os queridinhos dos nossos clientes"
          href="/produtos?ordenar=vendidos"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading title="Marcas parceiras" subtitle="Trabalhamos com quem há mais confiança no mercado" />
        <BrandStrip />
      </section>

      <NewsletterSection />

      <TrustBadges />
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
  href,
}: {
  title: string;
  subtitle?: string;
  href?: string;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="flex shrink-0 items-center gap-1 text-sm font-medium text-brand hover:underline">
          Ver tudo <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
