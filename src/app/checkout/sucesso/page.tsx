import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sql } from "@/lib/db";
import { ClearCartOnSuccess } from "./clear-cart";

export default async function CheckoutSucessoPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const orderId = typeof params.external_reference === "string" ? params.external_reference : undefined;
  const orders = orderId ? await sql`SELECT id FROM orders WHERE id = ${orderId}` : [];
  const order = orders[0];

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
      <ClearCartOnSuccess />
      <span className="flex size-16 items-center justify-center rounded-full bg-neon/15 text-neon">
        <CheckCircle2 className="size-9" />
      </span>
      <h1 className="text-2xl font-bold">Pagamento aprovado!</h1>
      <p className="text-sm text-muted-foreground">
        {order ? (
          <>
            Seu pedido <span className="font-semibold text-foreground">#{order.id.slice(0, 8).toUpperCase()}</span> foi
            confirmado. Você vai receber atualizações por e-mail e pode acompanhar tudo na sua conta.
          </>
        ) : (
          "Seu pagamento foi confirmado pelo Mercado Pago."
        )}
      </p>
      <div className="mt-4 flex gap-3">
        <Button render={<Link href="/conta" />} variant="secondary">
          Acompanhar pedido
        </Button>
        <Button render={<Link href="/produtos" />}>Continuar comprando</Button>
      </div>
    </div>
  );
}
