"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  LogOut,
  MapPin,
  PackageCheck,
  PlusCircle,
  Truck,
  User,
} from "lucide-react";
import { formatPrice } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Order = {
  id: string;
  date: string;
  status: "Entregue" | "Em trânsito" | "Processando";
  total: number;
  items: string[];
};

const MOCK_ORDERS: Order[] = [
  { id: "VLX48213", date: "2026-07-02", status: "Entregue", total: 449.9, items: ["Controle DualSense PS5"] },
  { id: "VLX47950", date: "2026-06-18", status: "Em trânsito", total: 1299.0, items: ["Redmi Note 13 128GB"] },
  { id: "VLX46810", date: "2026-05-30", status: "Processando", total: 219.9, items: ["Fone JBL Tune 510BT"] },
];

const STATUS_STYLES: Record<Order["status"], string> = {
  Entregue: "bg-neon/15 text-neon",
  "Em trânsito": "bg-brand/15 text-brand",
  Processando: "bg-amber-500/15 text-amber-400",
};

export default function AccountPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [name, setName] = useState("Marcos Rodrigues");

  if (!loggedIn) {
    return <AuthScreen onAuth={(n) => { setName(n); setLoggedIn(true); }} />;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-brand/15 text-brand">
            <User className="size-6" />
          </span>
          <div>
            <p className="text-lg font-bold">Olá, {name.split(" ")[0]}</p>
            <p className="text-sm text-muted-foreground">Bem-vindo(a) de volta à Voltix</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="gap-2" onClick={() => setLoggedIn(false)}>
          <LogOut className="size-4" /> Sair
        </Button>
      </div>

      <Tabs defaultValue="pedidos">
        <TabsList>
          <TabsTrigger value="pedidos">Meus pedidos</TabsTrigger>
          <TabsTrigger value="enderecos">Endereços</TabsTrigger>
          <TabsTrigger value="dados">Dados pessoais</TabsTrigger>
        </TabsList>

        <TabsContent value="pedidos" className="space-y-3 pt-6">
          {MOCK_ORDERS.map((order) => (
            <div key={order.id} className="rounded-2xl border border-white/10 bg-card p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">Pedido #{order.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.date).toLocaleDateString("pt-BR")} &middot; {order.items.join(", ")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={cn("border-0", STATUS_STYLES[order.status])}>{order.status}</Badge>
                  <p className="font-bold">{formatPrice(order.total)}</p>
                </div>
              </div>
              <Separator className="my-3" />
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                {order.status === "Entregue" ? (
                  <PackageCheck className="size-4 text-neon" />
                ) : (
                  <Truck className="size-4 text-brand" />
                )}
                {order.status === "Entregue"
                  ? "Entregue com sucesso"
                  : order.status === "Em trânsito"
                    ? "Saiu para entrega — previsão em 2 dias"
                    : "Pagamento aprovado — preparando envio"}
                <Button variant="link" size="sm" className="ml-auto h-auto p-0 text-brand">
                  Ver detalhes
                </Button>
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="enderecos" className="space-y-3 pt-6">
          <div className="rounded-2xl border border-white/10 bg-card p-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-brand" />
              <div>
                <p className="text-sm font-semibold">Casa &middot; <span className="text-muted-foreground font-normal">Padrão</span></p>
                <p className="text-sm text-muted-foreground">
                  Rua das Tecnologias, 123 — Barra da Tijuca, Rio de Janeiro/RJ — CEP 22640-100
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={() => toast.info("Formulário de novo endereço em breve")}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 p-5 text-sm text-muted-foreground hover:border-brand/40 hover:text-foreground"
          >
            <PlusCircle className="size-4" /> Adicionar novo endereço
          </button>
        </TabsContent>

        <TabsContent value="dados" className="pt-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Dados atualizados com sucesso!");
            }}
            className="max-w-lg space-y-4 rounded-2xl border border-white/10 bg-card p-5"
          >
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Nome completo</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} className="h-10 border-white/10 bg-secondary/60" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">E-mail</Label>
              <Input type="email" defaultValue="marcos@email.com" className="h-10 border-white/10 bg-secondary/60" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Telefone</Label>
              <Input defaultValue="(21) 90000-0000" className="h-10 border-white/10 bg-secondary/60" />
            </div>
            <Button type="submit">Salvar alterações</Button>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function AuthScreen({ onAuth }: { onAuth: (name: string) => void }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-12">
      <span className="flex size-12 items-center justify-center rounded-full bg-brand/15 text-brand">
        <User className="size-6" />
      </span>
      <h1 className="mt-3 text-2xl font-bold">Minha conta</h1>
      <p className="mt-1 text-center text-sm text-muted-foreground">
        Acompanhe pedidos, favoritos e dados de entrega em um só lugar.
      </p>

      <Tabs defaultValue="entrar" className="mt-8 w-full">
        <TabsList className="w-full">
          <TabsTrigger value="entrar" className="flex-1">Entrar</TabsTrigger>
          <TabsTrigger value="cadastrar" className="flex-1">Criar conta</TabsTrigger>
        </TabsList>

        <TabsContent value="entrar" className="pt-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onAuth("Marcos Rodrigues");
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">E-mail</Label>
              <Input type="email" required placeholder="voce@email.com" className="h-10 border-white/10 bg-secondary/60" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Senha</Label>
              <Input type="password" required placeholder="••••••••" className="h-10 border-white/10 bg-secondary/60" />
            </div>
            <Button type="submit" className="w-full">Entrar</Button>
          </form>
          <SocialLogin onAuth={onAuth} />
        </TabsContent>

        <TabsContent value="cadastrar" className="pt-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              onAuth((form.get("nome") as string) || "Cliente Voltix");
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Nome completo</Label>
              <Input name="nome" required placeholder="Seu nome" className="h-10 border-white/10 bg-secondary/60" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">E-mail</Label>
              <Input type="email" required placeholder="voce@email.com" className="h-10 border-white/10 bg-secondary/60" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Senha</Label>
              <Input type="password" required placeholder="••••••••" className="h-10 border-white/10 bg-secondary/60" />
            </div>
            <Button type="submit" className="w-full">Criar conta</Button>
          </form>
          <SocialLogin onAuth={onAuth} />
        </TabsContent>
      </Tabs>

      <p className="mt-6 text-xs text-muted-foreground">
        Precisa de ajuda? <Link href="/ajuda" className="text-brand hover:underline">Fale conosco</Link>
      </p>
    </div>
  );
}

function SocialLogin({ onAuth }: { onAuth: (name: string) => void }) {
  return (
    <div className="mt-5">
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <Separator className="flex-1" /> ou continue com <Separator className="flex-1" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button variant="outline" className="border-white/10" onClick={() => onAuth("Marcos Rodrigues")}>
          Google
        </Button>
        <Button variant="outline" className="border-white/10" onClick={() => onAuth("Marcos Rodrigues")}>
          Facebook
        </Button>
      </div>
    </div>
  );
}
