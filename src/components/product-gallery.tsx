"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ProductImage } from "@/components/product-image";
import { cn } from "@/lib/utils";

export function ProductGallery({ productId, category, images }: { productId: string; category: string; images: string[] }) {
  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      <div className="flex gap-2.5 overflow-x-auto sm:flex-col sm:overflow-visible">
        {images.map((image, i) => (
          <button
            key={image}
            onClick={() => setActive(i)}
            className={cn(
              "size-16 shrink-0 overflow-hidden rounded-lg border-2 transition",
              active === i ? "border-brand" : "border-white/10 opacity-70 hover:opacity-100"
            )}
          >
            <ProductImage category={category} seed={`${productId}-${image}`} className="size-full" iconClassName="size-6" />
          </button>
        ))}
      </div>

      <button
        onClick={() => setZoomOpen(true)}
        className="group relative flex-1 overflow-hidden rounded-2xl border border-white/10"
        aria-label="Ampliar imagem"
      >
        <ProductImage
          category={category}
          seed={`${productId}-${images[active]}`}
          className="aspect-square size-full transition duration-300 group-hover:scale-105"
          iconClassName="size-28"
        />
        <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur">
          <ZoomIn className="size-3.5" /> Ampliar
        </span>
      </button>

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-2xl border-white/10 bg-background p-2">
          <DialogTitle className="sr-only">Imagem ampliada do produto</DialogTitle>
          <ProductImage
            category={category}
            seed={`${productId}-${images[active]}`}
            className="aspect-square size-full rounded-xl"
            iconClassName="size-40"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
