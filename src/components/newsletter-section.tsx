"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterSection() {
  const [email, setEmail] = useState("");

  return (
    <section className="relative overflow-hidden rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/15 via-card to-card p-6 sm:p-10">
      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-brand/15 text-brand">
          <Mail className="size-6" />
        </span>
        <h2 className="text-2xl font-bold sm:text-3xl">Ganhe 10% OFF na primeira compra</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Assine nossa newsletter e receba o cupom, além de lançamentos e ofertas exclusivas em
          primeira mão.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!email.trim()) return;
            toast.success("Cupom enviado!", { description: "Confira seu e-mail: VOLTIX10" });
            setEmail("");
          }}
          className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
        >
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="h-11 flex-1 border-white/10 bg-secondary/60"
          />
          <Button type="submit" className="h-11 shrink-0">
            Quero meu cupom
          </Button>
        </form>
      </div>
    </section>
  );
}
