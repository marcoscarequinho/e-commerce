import { InstitutionalPage } from "@/components/institutional-page";

export const metadata = { title: "Termos de uso" };

export default function TermosPage() {
  return (
    <InstitutionalPage title="Termos de uso" updatedAt="10/06/2026">
      <p>
        Ao acessar e utilizar o site da Voltix, você concorda com os termos e condições descritos
        nesta página.
      </p>
      <h2>Uso do site</h2>
      <p>
        O conteúdo disponibilizado é de uso pessoal e não comercial. É proibida a reprodução total
        ou parcial sem autorização prévia.
      </p>
      <h2>Preços e disponibilidade</h2>
      <p>
        Preços e estoque estão sujeitos a alteração sem aviso prévio. Reservamo-nos o direito de
        cancelar pedidos em caso de erro de precificação evidente.
      </p>
      <h2>Responsabilidades</h2>
      <p>O usuário é responsável por manter a confidencialidade de seus dados de acesso à conta.</p>
    </InstitutionalPage>
  );
}
