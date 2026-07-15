import Link from "next/link";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutPendentePage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-amber-500/15 text-amber-500">
        <Clock className="size-9" />
      </span>
      <h1 className="text-2xl font-bold">Pagamento em análise</h1>
      <p className="text-sm text-muted-foreground">
        Seu pagamento está sendo processado (comum em boleto e alguns cartões). Assim que for aprovado, você recebe a
        confirmação por e-mail.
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
