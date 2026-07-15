import { BadgeCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const badges = [
  { icon: ShieldCheck, title: "Compra 100% segura", description: "Ambiente protegido e certificado" },
  { icon: Truck, title: "Entrega para todo Brasil", description: "Frete grátis acima de R$ 299" },
  { icon: RotateCcw, title: "Troca facilitada", description: "Até 30 dias para trocar ou devolver" },
  { icon: BadgeCheck, title: "Produtos com garantia", description: "Garantia oficial em todos os itens" },
];

export function TrustBadges() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {badges.map((badge) => (
        <div
          key={badge.title}
          className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-card p-5 text-center"
        >
          <badge.icon className="size-6 text-brand" />
          <p className="text-sm font-semibold">{badge.title}</p>
          <p className="text-xs text-muted-foreground">{badge.description}</p>
        </div>
      ))}
    </div>
  );
}
