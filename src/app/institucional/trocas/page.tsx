import { InstitutionalPage } from "@/components/institutional-page";

export const metadata = { title: "Política de troca e devolução" };

export default function TrocasPage() {
  return (
    <InstitutionalPage title="Política de troca e devolução" updatedAt="10/06/2026">
      <p>
        Você tem até <strong>30 dias corridos</strong> após o recebimento para solicitar troca ou
        devolução, conforme o Código de Defesa do Consumidor.
      </p>
      <h2>Como solicitar</h2>
      <p>
        Acesse Minha conta &gt; Meus pedidos, selecione o item desejado e escolha entre troca ou
        reembolso. Nossa equipe entrará em contato para agendar a coleta gratuita.
      </p>
      <h2>Condições do produto</h2>
      <p>
        O produto deve estar em sua embalagem original, sem sinais de uso, acompanhado de nota
        fiscal e todos os acessórios inclusos.
      </p>
      <h2>Prazo de reembolso</h2>
      <p>Em até 10 dias úteis após a confirmação de recebimento do produto em nosso centro de distribuição.</p>
    </InstitutionalPage>
  );
}
