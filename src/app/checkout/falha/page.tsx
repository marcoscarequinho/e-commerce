import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutFalhaPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-destructive/15 text-destructive">
        <XCircle className="size-9" />
      </span>
      <h1 className="text-2xl font-bold">Pagamento não aprovado</h1>
      <p className="text-sm text-muted-foreground">
        Não conseguimos confirmar seu pagamento. Verifique os dados e tente novamente, ou escolha outra forma de
        pagamento.
      </p>
      <div className="mt-4 flex gap-3">
        <Button render={<Link href="/checkout" />}>Tentar novamente</Button>
        <Button render={<Link href="/carrinho" />} variant="secondary">
          Voltar ao carrinho
        </Button>
      </div>
    </div>
  );
}
