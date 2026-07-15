"use client";

import { useState } from "react";
import { MessageCircle, Send, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Message = { from: "bot" | "user"; text: string };

const QUICK_REPLIES = [
  "Onde está meu pedido?",
  "Quero trocar um produto",
  "Formas de pagamento",
];

const BOT_RESPONSES: Record<string, string> = {
  "Onde está meu pedido?":
    "Você pode acompanhar seu pedido em tempo real na área 'Minha conta > Meus pedidos'. Precisa do número do pedido?",
  "Quero trocar um produto":
    "Sem problemas! Você tem até 30 dias corridos para solicitar troca ou devolução. Veja o passo a passo em Política de troca e devolução.",
  "Formas de pagamento":
    "Aceitamos Pix (com desconto), cartão de crédito em até 12x e boleto bancário.",
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Olá! 👋 Sou o assistente virtual da Voltix. Como posso ajudar hoje?" },
  ]);
  const [draft, setDraft] = useState("");

  function send(text: string) {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { from: "user", text }]);
    setDraft("");
    setTimeout(() => {
      const reply =
        BOT_RESPONSES[text] ??
        "Obrigado pela mensagem! Um de nossos especialistas vai continuar por aqui em instantes.";
      setMessages((prev) => [...prev, { from: "bot", text: reply }]);
    }, 500);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-[28rem] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-popover shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-brand/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-brand text-brand-foreground">
                <Zap className="size-4" fill="currentColor" />
              </span>
              <div>
                <p className="text-sm font-semibold">Suporte Voltix</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-neon" /> Online agora
                </p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fechar chat" className="text-muted-foreground hover:text-foreground">
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm",
                  message.from === "bot"
                    ? "bg-secondary text-secondary-foreground"
                    : "ml-auto bg-brand text-brand-foreground"
                )}
              >
                {message.text}
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_REPLIES.map((reply) => (
                <button
                  key={reply}
                  onClick={() => send(reply)}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted-foreground hover:border-brand/50 hover:text-foreground"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="h-10 flex-1 rounded-full border border-white/10 bg-secondary/60 px-4 text-sm outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button type="submit" size="icon" className="size-10 shrink-0 rounded-full">
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      )}

      <Button
        onClick={() => setOpen((v) => !v)}
        size="icon"
        className="size-14 rounded-full glow-brand"
        aria-label="Abrir chat de atendimento"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </Button>
    </div>
  );
}
