import { Mail, MessageCircle, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = { title: "Central de ajuda — Voltix" };

const FAQS = [
  {
    question: "Quanto tempo leva para meu pedido chegar?",
    answer: "O prazo padrão é de 5 a 8 dias úteis, podendo variar conforme a região. Também oferecemos entrega expressa em 2 a 3 dias úteis.",
  },
  {
    question: "Posso trocar um produto após a compra?",
    answer: "Sim! Você tem até 30 dias corridos para solicitar troca ou devolução, veja detalhes na nossa Política de troca e devolução.",
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Aceitamos Pix (com 5% de desconto), cartão de crédito em até 12x sem juros e boleto bancário.",
  },
  {
    question: "Como acompanho meu pedido?",
    answer: "Acesse Minha conta > Meus pedidos para ver o status atualizado e o código de rastreio.",
  },
];

export default function AjudaPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Central de ajuda</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Tire suas dúvidas ou fale diretamente com nosso time de atendimento.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3" id="contato">
        <ContactCard icon={MessageCircle} title="WhatsApp" description="(21) 90000-0000" />
        <ContactCard icon={Mail} title="E-mail" description="atendimento@voltix.com.br" />
        <ContactCard icon={Phone} title="Telefone" description="0800 000 0000" />
      </div>

      <h2 className="mb-4 mt-12 text-xl font-bold">Perguntas frequentes</h2>
      <Accordion className="rounded-2xl border border-white/10 bg-card px-2">
        {FAQS.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="px-3 text-left text-sm font-medium">{faq.question}</AccordionTrigger>
            <AccordionContent className="px-3 text-sm text-muted-foreground">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

function ContactCard({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-card p-5 text-center">
      <Icon className="size-5 text-brand" />
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
