"use client";

import { useState } from "react";
import { toast } from "sonner";
import { categories, brands } from "@/lib/data";
import { useCatalogStore, createEmptyProduct, slugify } from "@/lib/catalog-store";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export function ProductFormDialog({
  open,
  onOpenChange,
  product,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
}) {
  const products = useCatalogStore((state) => state.products);
  const addProduct = useCatalogStore((state) => state.addProduct);
  const updateProduct = useCatalogStore((state) => state.updateProduct);
  const isEditing = Boolean(product);

  const [form, setForm] = useState<Product>(createEmptyProduct());
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setForm(product ? { ...product } : createEmptyProduct());
    }
  }

  function update<K extends keyof Product>(key: K, value: Product[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.name.trim()) {
      toast.error("Informe o nome do produto");
      return;
    }

    let slug = slugify(form.name);
    const collides = (candidate: string) =>
      products.some((p) => p.slug === candidate && p.id !== form.id);
    if (!slug) slug = form.id;
    if (collides(slug)) slug = `${slug}-${form.id.slice(-4)}`;

    const payload: Product = { ...form, slug };

    if (isEditing) {
      updateProduct(form.id, payload);
      toast.success("Produto atualizado");
    } else {
      addProduct(payload);
      toast.success("Produto criado");
    }
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto border-border bg-background">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Editar produto" : "Novo produto"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Atualize as informações do produto." : "Preencha os dados para adicionar um produto ao catálogo."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Nome do produto" className="sm:col-span-2">
              <Input
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="h-10 border-border bg-secondary/60"
              />
            </Field>

            <Field label="Categoria">
              <Select value={form.category} onValueChange={(value) => value && update("category", value)}>
                <SelectTrigger className="h-10 w-full border-border bg-secondary/60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.slug} value={c.slug}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field label="Marca">
              <Select value={form.brand} onValueChange={(value) => value && update("brand", value)}>
                <SelectTrigger className="h-10 w-full border-border bg-secondary/60">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {brands.map((b) => (
                    <SelectItem key={b.slug} value={b.slug}>
                      {b.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field label="Preço (R$)">
              <Input
                type="number"
                step="0.01"
                min="0"
                required
                value={form.price}
                onChange={(e) => update("price", Number(e.target.value))}
                className="h-10 border-border bg-secondary/60"
              />
            </Field>

            <Field label="Preço original (opcional)">
              <Input
                type="number"
                step="0.01"
                min="0"
                value={form.originalPrice ?? ""}
                onChange={(e) => update("originalPrice", e.target.value ? Number(e.target.value) : undefined)}
                className="h-10 border-border bg-secondary/60"
              />
            </Field>

            <Field label="Estoque">
              <Input
                type="number"
                min="0"
                required
                value={form.stock}
                onChange={(e) => update("stock", Number(e.target.value))}
                className="h-10 border-border bg-secondary/60"
              />
            </Field>

            <Field label="Parcelas (sem juros)">
              <Input
                type="number"
                min="1"
                required
                value={form.installments}
                onChange={(e) => update("installments", Number(e.target.value))}
                className="h-10 border-border bg-secondary/60"
              />
            </Field>

            <Field label="Descrição curta" className="sm:col-span-2">
              <Input
                value={form.shortDescription}
                onChange={(e) => update("shortDescription", e.target.value)}
                className="h-10 border-border bg-secondary/60"
              />
            </Field>

            <Field label="Descrição completa" className="sm:col-span-2">
              <Textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                className="border-border bg-secondary/60"
                rows={3}
              />
            </Field>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 rounded-xl border border-border bg-secondary/30 p-4">
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={Boolean(form.isNew)} onCheckedChange={(v) => update("isNew", Boolean(v))} />
              Lançamento
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={Boolean(form.isBestSeller)} onCheckedChange={(v) => update("isBestSeller", Boolean(v))} />
              Mais vendido
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={Boolean(form.isFlashDeal)} onCheckedChange={(v) => update("isFlashDeal", Boolean(v))} />
              Oferta relâmpago
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={Boolean(form.freeShipping)} onCheckedChange={(v) => update("freeShipping", Boolean(v))} />
              Frete grátis
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">{isEditing ? "Salvar alterações" : "Criar produto"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label className="mb-1.5 block text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
