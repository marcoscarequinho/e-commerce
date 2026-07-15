"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Banknote,
  Check,
  CreditCard,
  MapPin,
  QrCode,
  User,
} from "lucide-react";
import { formatPrice } from "@/lib/data";
import { useCartDetails } from "@/lib/store";
import { useMounted } from "@/hooks/use-mounted";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const STEPS = ["Dados pessoais", "Endereço", "Pagamento", "Confirmação"];

export default function CheckoutPage() {
  const mounted = useMounted();
  const items = useCartDetails();
  const [step, setStep] = useState(0);
  const [payment, setPayment] = useState("pix");
  const [isRedirecting, setIsRedirecting] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 299 || subtotal === 0 ? 0 : 24.9;
  const pixDiscount = payment === "pix" ? subtotal * 0.05 : 0;
  const total = subtotal + shipping - pixDiscount;

  async function handleConfirm() {
    setIsRedirecting(true);
    try {
      const response = await fetch("/api/mercadopago/preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ product, quantity }) => ({
            id: product.id,
            title: product.name,
            quantity,
            unit_price: product.price,
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.initPoint) {
        throw new Error(data.error ?? "Falha ao iniciar pagamento");
      }

      window.location.href = data.initPoint;
    } catch (error) {
      console.error(error);
      toast.error("Não foi possível iniciar o pagamento. Tente novamente.");
      setIsRedirecting(false);
    }
  }

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-24 text-center">
        <h1 className="text-xl font-bold">Seu carrinho está vazio</h1>
        <p className="text-sm text-muted-foreground">Adicione produtos antes de finalizar a compra.</p>
        <Button render={<Link href="/produtos" />} className="mt-2">
          Ver produtos
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Finalizar compra</h1>

      <Stepper current={step} />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
        <div className="rounded-2xl border border-border bg-card p-6">
          {step === 0 && <PersonalStep />}
          {step === 1 && <AddressStep />}
          {step === 2 && <PaymentStep payment={payment} setPayment={setPayment} />}

          <div className="mt-8 flex justify-between">
            <Button
              variant="ghost"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              Voltar
            </Button>
            {step < 2 ? (
              <Button onClick={() => setStep((s) => Math.min(2, s + 1))}>Continuar</Button>
            ) : (
              <Button className="glow-brand" onClick={handleConfirm} disabled={isRedirecting}>
                {isRedirecting ? "Redirecionando..." : "Confirmar pedido"}
              </Button>
            )}
          </div>
        </div>

        <div className="h-fit space-y-3 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold">Resumo</h2>
          <div className="max-h-56 space-y-2 overflow-y-auto text-sm">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-muted-foreground">
                <span className="truncate pr-2">
                  {quantity}x {product.name}
                </span>
                <span className="shrink-0 text-foreground">{formatPrice(product.price * quantity)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5 border-t border-border pt-3 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Frete</span>
              <span>{shipping === 0 ? "Grátis" : formatPrice(shipping)}</span>
            </div>
            {pixDiscount > 0 && (
              <div className="flex justify-between text-neon">
                <span>Desconto Pix</span>
                <span>-{formatPrice(pixDiscount)}</span>
              </div>
            )}
          </div>
          <div className="flex justify-between border-t border-border pt-3 text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stepper({ current }: { current: number }) {
  return (
    <div className="flex items-center">
      {STEPS.map((label, i) => (
        <div key={label} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={cn(
                "flex size-8 items-center justify-center rounded-full border text-xs font-semibold",
                i < current
                  ? "border-brand bg-brand text-brand-foreground"
                  : i === current
                    ? "border-brand text-brand"
                    : "border-border text-muted-foreground"
              )}
            >
              {i < current ? <Check className="size-4" /> : i + 1}
            </div>
            <span className={cn("hidden text-xs sm:block", i === current ? "text-foreground" : "text-muted-foreground")}>
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={cn("mx-2 h-0.5 flex-1", i < current ? "bg-brand" : "bg-border")} />
          )}
        </div>
      ))}
    </div>
  );
}

function PersonalStep() {
  return (
    <div>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
        <User className="size-5 text-brand" /> Dados pessoais
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Nome completo" placeholder="Seu nome" />
        <Field label="E-mail" type="email" placeholder="voce@email.com" />
        <Field label="CPF" placeholder="000.000.000-00" />
        <Field label="Telefone" placeholder="(00) 00000-0000" />
      </div>
    </div>
  );
}

function AddressStep() {
  return (
    <div>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
        <MapPin className="size-5 text-brand" /> Endereço de entrega
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="CEP" placeholder="00000-000" />
        <Field label="Cidade" placeholder="Sua cidade" />
        <Field label="Endereço" placeholder="Rua, avenida..." className="sm:col-span-2" />
        <Field label="Número" placeholder="123" />
        <Field label="Complemento" placeholder="Apto, bloco (opcional)" />
        <Field label="Bairro" placeholder="Seu bairro" />
        <Field label="Estado" placeholder="UF" />
      </div>
    </div>
  );
}

function PaymentStep({ payment, setPayment }: { payment: string; setPayment: (v: string) => void }) {
  return (
    <div>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
        <CreditCard className="size-5 text-brand" /> Forma de pagamento
      </h2>
      <RadioGroup value={payment} onValueChange={setPayment} className="space-y-3">
        <PaymentOption value="pix" icon={QrCode} title="Pix" description="Aprovação imediata, 5% de desconto" />
        <PaymentOption value="cartao" icon={CreditCard} title="Cartão de crédito" description="Em até 12x sem juros" />
        <PaymentOption value="boleto" icon={Banknote} title="Boleto bancário" description="Vencimento em 3 dias úteis" />
      </RadioGroup>

      {payment === "cartao" && (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Número do cartão" placeholder="0000 0000 0000 0000" className="sm:col-span-2" />
          <Field label="Nome impresso no cartão" placeholder="Nome completo" className="sm:col-span-2" />
          <Field label="Validade" placeholder="MM/AA" />
          <Field label="CVV" placeholder="000" />
        </div>
      )}
    </div>
  );
}

function PaymentOption({
  value,
  icon: Icon,
  title,
  description,
}: {
  value: string;
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <Label
      htmlFor={value}
      className="flex cursor-pointer items-center gap-3 rounded-xl border border-border p-4 has-[[data-state=checked]]:border-brand has-[[data-state=checked]]:bg-brand/10"
    >
      <RadioGroupItem value={value} id={value} />
      <Icon className="size-5 text-brand" />
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </Label>
  );
}

function Field({
  label,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <Input required className="h-10 border-border bg-secondary/60" {...props} />
    </div>
  );
}
