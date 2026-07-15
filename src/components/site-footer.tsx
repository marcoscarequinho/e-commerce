import Link from "next/link";
import { Mail, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/brand-icons";

const institutional = [
  { label: "Sobre a Voltix", href: "/institucional/sobre" },
  { label: "Política de troca e devolução", href: "/institucional/trocas" },
  { label: "Política de privacidade", href: "/institucional/privacidade" },
  { label: "Termos de uso", href: "/institucional/termos" },
  { label: "Trabalhe conosco", href: "/institucional/carreiras" },
];

const help = [
  { label: "Central de ajuda", href: "/ajuda" },
  { label: "Meus pedidos", href: "/conta" },
  { label: "Trocas e garantia", href: "/institucional/trocas" },
  { label: "Fale conosco", href: "/ajuda#contato" },
];

const payments = ["Pix", "Visa", "Mastercard", "Elo", "Boleto", "Amex"];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-1.5 text-xl font-bold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground">
              <Zap className="size-5" fill="currentColor" />
            </span>
            Voltix
          </Link>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Tecnologia de smartphones a acessórios, com curadoria, entrega rápida e suporte que
            resolve. Inovação de verdade, sem enrolação.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <SocialIcon href="#" label="Instagram"><InstagramIcon className="size-4.5" /></SocialIcon>
            <SocialIcon href="#" label="Facebook"><FacebookIcon className="size-4.5" /></SocialIcon>
            <SocialIcon href="#" label="YouTube"><YoutubeIcon className="size-4.5" /></SocialIcon>
            <SocialIcon href="https://wa.me/5500000000000" label="WhatsApp"><MessageCircle className="size-4.5" /></SocialIcon>
          </div>
        </div>

        <FooterColumn title="Institucional" links={institutional} />
        <FooterColumn title="Atendimento" links={help} />

        <div>
          <h3 className="text-sm font-semibold text-foreground">Contato</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-brand" /> atendimento@voltix.com.br
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="size-4 text-brand" /> (21) 0000-0000 &middot; WhatsApp
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-brand" /> Compra 100% segura
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {payments.map((method) => (
              <span
                key={method}
                className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-xs font-medium text-muted-foreground"
              >
                {method}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Voltix Tecnologia Ltda. CNPJ 00.000.000/0001-00. Todos os direitos reservados.
            </p>
            <Link href="/admin" className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
              Painel administrativo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="transition hover:text-foreground">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition hover:border-brand/50 hover:text-brand"
    >
      {children}
    </Link>
  );
}
