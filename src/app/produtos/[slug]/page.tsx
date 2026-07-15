import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { categories, formatPrice, getProductBySlug, getRelatedProducts, products } from "@/lib/data";
import { ProductGallery } from "@/components/product-gallery";
import { ProductActions } from "@/components/product-actions";
import { ProductReviews } from "@/components/product-reviews";
import { ShippingCalculator } from "@/components/shipping-calculator";
import { StarRating } from "@/components/star-rating";
import { ProductCard } from "@/components/product-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.slug === product.category);
  const related = getRelatedProducts(product);
  const discountPct = product.originalPrice
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <p className="mb-6 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link> /{" "}
        <Link href={`/produtos?categoria=${product.category}`} className="hover:text-foreground">
          {category?.name}
        </Link>{" "}
        / <span className="text-foreground">{product.name}</span>
      </p>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ProductGallery productId={product.id} category={product.category} images={product.images} />

        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-3">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />
            {product.freeShipping && (
              <span className="flex items-center gap-1 text-xs font-medium text-neon">
                <CheckCircle2 className="size-3.5" /> Frete grátis
              </span>
            )}
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-card p-5">
            {product.originalPrice && (
              <div className="mb-1 flex items-center gap-2">
                <p className="text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice)}</p>
                <span className="rounded-md bg-brand/15 px-1.5 py-0.5 text-xs font-semibold text-brand">
                  -{discountPct}%
                </span>
              </div>
            )}
            <p className="text-3xl font-bold">{formatPrice(product.price)}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              ou {product.installments}x de {formatPrice(product.price / product.installments)} sem juros
            </p>
            <p className="mt-1 text-sm font-medium text-neon">5% de desconto pagando com Pix</p>

            <div className="mt-5">
              <ProductActions product={product} />
            </div>
          </div>

          <div className="mt-4">
            <ShippingCalculator freeShipping={product.freeShipping} />
          </div>
        </div>
      </div>

      <div className="mt-14">
        <Tabs defaultValue="descricao">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="descricao">Descrição</TabsTrigger>
            <TabsTrigger value="especificacoes">Especificações</TabsTrigger>
            <TabsTrigger value="avaliacoes">Avaliações ({product.reviewCount})</TabsTrigger>
          </TabsList>
          <TabsContent value="descricao" className="max-w-3xl pt-6 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </TabsContent>
          <TabsContent value="especificacoes" className="pt-6">
            <table className="w-full max-w-2xl border-collapse overflow-hidden rounded-xl border border-white/10 text-sm">
              <tbody>
                {product.specs.map((spec, i) => (
                  <tr key={spec.label} className={i % 2 === 0 ? "bg-card" : "bg-secondary/30"}>
                    <td className="w-1/3 px-4 py-2.5 font-medium text-foreground">{spec.label}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TabsContent>
          <TabsContent value="avaliacoes" className="pt-6">
            <ProductReviews initialReviews={product.reviews} rating={product.rating} reviewCount={product.reviewCount} />
          </TabsContent>
        </Tabs>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="mb-5 text-xl font-bold">Quem comprou este também comprou</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
