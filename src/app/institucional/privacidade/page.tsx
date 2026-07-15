import { InstitutionalPage } from "@/components/institutional-page";

export const metadata = { title: "Política de privacidade" };

export default function PrivacidadePage() {
  return (
    <InstitutionalPage title="Política de privacidade" updatedAt="10/06/2026">
      <p>
        A Voltix respeita sua privacidade e trata seus dados pessoais em conformidade com a Lei
        Geral de Proteção de Dados (LGPD).
      </p>
      <h2>Dados coletados</h2>
      <p>Nome, e-mail, telefone, endereço e dados de pagamento necessários para processar seus pedidos.</p>
      <h2>Uso dos dados</h2>
      <p>
        Utilizamos suas informações exclusivamente para processar compras, entregas, atendimento e,
        mediante consentimento, para envio de ofertas e novidades.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento através
        do e-mail atendimento@voltix.com.br.
      </p>
    </InstitutionalPage>
  );
}
