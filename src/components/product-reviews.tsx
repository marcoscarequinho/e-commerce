"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import type { Review } from "@/lib/types";
import { StarRating } from "@/components/star-rating";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function ProductReviews({ initialReviews, rating, reviewCount }: { initialReviews: Review[]; rating: number; reviewCount: number }) {
  const [reviews, setReviews] = useState(initialReviews);
  const [draft, setDraft] = useState("");
  const [stars, setStars] = useState(5);

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <div>
        <p className="text-4xl font-bold">{rating.toFixed(1)}</p>
        <StarRating rating={rating} className="mt-1" />
        <p className="mt-1 text-sm text-muted-foreground">{reviewCount} avaliações</p>
      </div>

      <div className="space-y-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            setReviews((prev) => [
              { id: `local-${Date.now()}`, author: "Você", rating: stars, date: new Date().toISOString().slice(0, 10), comment: draft },
              ...prev,
            ]);
            setDraft("");
            toast.success("Avaliação publicada. Obrigado pelo feedback!");
          }}
          className="rounded-xl border border-white/10 bg-secondary/30 p-4"
        >
          <p className="mb-2 text-sm font-medium">Deixe sua avaliação</p>
          <div className="mb-3 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <button key={i} type="button" onClick={() => setStars(i + 1)} aria-label={`${i + 1} estrelas`}>
                <Star className={cn("size-5", i < stars ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40")} />
              </button>
            ))}
          </div>
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Conte como foi sua experiência com o produto..."
            className="border-white/10 bg-secondary/60"
          />
          <Button type="submit" size="sm" className="mt-3">
            Publicar avaliação
          </Button>
        </form>

        <div className="space-y-4">
          {reviews.length === 0 && (
            <p className="text-sm text-muted-foreground">Este produto ainda não tem avaliações. Seja o primeiro!</p>
          )}
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-white/5 pb-4 last:border-b-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{review.author}</p>
                <p className="text-xs text-muted-foreground">{review.date}</p>
              </div>
              <StarRating rating={review.rating} className="mt-1" />
              <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
