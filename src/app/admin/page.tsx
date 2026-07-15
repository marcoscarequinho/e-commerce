"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  AlertTriangle,
  LayoutDashboard,
  Package,
  PackageX,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Wallet,
} from "lucide-react";
import { categories, formatPrice } from "@/lib/data";
import { useCatalogStore } from "@/lib/catalog-store";
import type { Product } from "@/lib/types";
import { useMounted } from "@/hooks/use-mounted";
import { ProductImage } from "@/components/product-image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { ProductFormDialog } from "@/components/admin/product-form-dialog";

export default function AdminPage() {
  const mounted = useMounted();
  const products = useCatalogStore((state) => state.products);
  const deleteProduct = useCatalogStore((state) => state.deleteProduct);
  const resetCatalog = useCatalogStore((state) => state.resetCatalog);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [resetOpen, setResetOpen] = useState(false);

  const stats = useMemo(() => {
    const stockValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
    const outOfStock = products.filter((p) => p.stock === 0).length;
    const onSale = products.filter((p) => p.originalPrice).length;
    return { total: products.length, stockValue, outOfStock, onSale };
  }, [products]);

  if (!mounted) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full bg-brand/15 text-brand">
            <LayoutDashboard className="size-5" />
          </span>
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Administração</h1>
            <p className="text-sm text-muted-foreground">Gerencie o catálogo de produtos da loja</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 border-border" onClick={() => setResetOpen(true)}>
            <RotateCcw className="size-4" /> Restaurar padrão
          </Button>
          <Button
            className="gap-2"
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            <Plus className="size-4" /> Novo produto
          </Button>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard icon={Package} label="Produtos no catálogo" value={String(stats.total)} />
        <StatCard icon={Wallet} label="Valor em estoque" value={formatPrice(stats.stockValue)} />
        <StatCard icon={PackageX} label="Sem estoque" value={String(stats.outOfStock)} />
        <StatCard icon={AlertTriangle} label="Em oferta" value={String(stats.onSale)} />
      </div>

      <p className="mb-3 text-xs text-muted-foreground">
        Alterações feitas aqui ficam salvas neste navegador e refletem imediatamente em toda a loja
        (nenhum servidor ou banco de dados real é usado nesta demonstração).
      </p>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-4 py-3 font-medium">Produto</th>
              <th className="px-4 py-3 font-medium">Categoria</th>
              <th className="px-4 py-3 font-medium">Preço</th>
              <th className="px-4 py-3 font-medium">Estoque</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const category = categories.find((c) => c.slug === product.category);
              return (
                <tr key={product.id} className="border-b border-border last:border-b-0 hover:bg-accent/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ProductImage
                        category={product.category}
                        seed={product.id}
                        className="size-11 shrink-0 rounded-lg"
                        iconClassName="size-5"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{category?.name ?? product.category}</td>
                  <td className="px-4 py-3 font-medium">{formatPrice(product.price)}</td>
                  <td className="px-4 py-3">
                    <span className={product.stock === 0 ? "font-medium text-destructive" : "text-muted-foreground"}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {product.isNew && <Badge className="border-0 bg-brand/15 text-brand">Novo</Badge>}
                      {product.isBestSeller && <Badge className="border-0 bg-neon/15 text-neon">Vendido</Badge>}
                      {product.isFlashDeal && <Badge className="border-0 bg-amber-500/15 text-amber-600">Oferta</Badge>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1.5">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Editar produto"
                        onClick={() => {
                          setEditing(product);
                          setFormOpen(true);
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Excluir produto"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(product)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <PackageX className="size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Nenhum produto no catálogo.</p>
          </div>
        )}
      </div>

      <ProductFormDialog open={formOpen} onOpenChange={setFormOpen} product={editing} />

      <Dialog open={Boolean(deleteTarget)} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent className="max-w-sm border-border bg-background">
          <DialogHeader>
            <DialogTitle>Excluir produto</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir &ldquo;{deleteTarget?.name}&rdquo;? Essa ação não pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (deleteTarget) {
                  deleteProduct(deleteTarget.id);
                  toast.success("Produto excluído");
                }
                setDeleteTarget(null);
              }}
            >
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent className="max-w-sm border-border bg-background">
          <DialogHeader>
            <DialogTitle>Restaurar catálogo padrão</DialogTitle>
            <DialogDescription>
              Isso vai descartar todos os produtos criados, editados ou excluídos neste navegador e
              restaurar o catálogo original da loja.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setResetOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                resetCatalog();
                toast.success("Catálogo restaurado");
                setResetOpen(false);
              }}
            >
              Restaurar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <Icon className="size-5 text-brand" />
      <p className="mt-2 text-xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
