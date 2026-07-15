"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getProductBySlug } from "@/lib/data";
import { ProductImage } from "@/components/product-image";
import { cn } from "@/lib/utils";

type Slide = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  gradient: string;
  productSlug: string;
};

const slides: Slide[] = [
  {
    eyebrow: "Lançamento",
    title: "Galaxy S24 Ultra chegou",
    description: "S Pen integrada, câmera de 200MP e até 12x sem juros.",
    cta: "Conferir oferta",
    href: "/produtos/smartphone-galaxy-s24-ultra",
    gradient: "from-blue-700 via-blue-950 to-slate-950",
    productSlug: "smartphone-galaxy-s24-ultra",
  },
  {
    eyebrow: "Ofertas relâmpago",
    title: "Até 30% OFF em notebooks",
    description: "Performance para trabalho, estudo e jogos com preços especiais por tempo limitado.",
    cta: "Ver ofertas",
    href: "/ofertas",
    gradient: "from-emerald-700 via-emerald-950 to-slate-950",
    productSlug: "lenovo-ideapad-gaming",
  },
  {
    eyebrow: "Casa inteligente",
    title: "Automatize sua rotina",
    description: "Câmeras, lâmpadas e tomadas inteligentes com até 20% de desconto.",
    cta: "Explorar smart home",
    href: "/produtos?categoria=smart-home",
    gradient: "from-violet-700 via-violet-950 to-slate-950",
    productSlug: "camera-seguranca-wifi",
  },
];

export function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {slides.map((slide) => {
            const product = getProductBySlug(slide.productSlug);
            return (
              <div key={slide.title} className="relative min-w-0 flex-[0_0_100%]">
                <div
                  className={cn(
                    "relative flex min-h-[320px] flex-col-reverse items-center gap-6 bg-linear-to-br px-6 py-8 sm:min-h-[380px] sm:flex-row sm:gap-4 sm:px-12",
                    slide.gradient
                  )}
                >
                  <div aria-hidden className="absolute inset-0 bg-grid" />
                  <div className="relative flex flex-1 flex-col items-center gap-4 text-center sm:items-start sm:text-left">
                    <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                      {slide.eyebrow}
                    </span>
                    <h2 className="max-w-lg text-3xl font-bold text-balance text-white sm:text-4xl">{slide.title}</h2>
                    <p className="max-w-md text-sm text-white/70 sm:text-base">{slide.description}</p>
                    <Link
                      href={slide.href}
                      className="mt-2 w-fit rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition hover:bg-brand-dim"
                    >
                      {slide.cta}
                    </Link>
                  </div>

                  {product && (
                    <Link href={`/produtos/${product.slug}`} className="group relative shrink-0">
                      <div
                        aria-hidden
                        className="absolute inset-0 scale-125 rounded-full bg-white/20 blur-3xl transition group-hover:bg-white/25"
                      />
                      <ProductImage
                        category={product.category}
                        seed={product.id}
                        className="relative size-40 rounded-2xl shadow-2xl ring-1 ring-white/20 transition group-hover:scale-[1.04] sm:size-64"
                        iconClassName="size-20 sm:size-32"
                      />
                      <div aria-hidden className="mx-auto mt-3 h-3 w-2/3 rounded-full bg-black/40 blur-md" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        aria-label="Slide anterior"
        className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/60 sm:flex"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        onClick={scrollNext}
        aria-label="Próximo slide"
        className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/60 sm:flex"
      >
        <ChevronRight className="size-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            onClick={() => scrollTo(i)}
            aria-label={`Ir para slide ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === selected ? "w-6 bg-brand" : "w-1.5 bg-white/40"
            )}
          />
        ))}
      </div>
    </div>
  );
}
