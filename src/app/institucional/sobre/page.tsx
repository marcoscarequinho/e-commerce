import { InstitutionalPage } from "@/components/institutional-page";

export const metadata = { title: "Sobre a Voltix" };

export default function SobrePage() {
  return (
    <InstitutionalPage title="Sobre a Voltix">
      <p>
        A Voltix nasceu para tornar a tecnologia acessível, confiável e sem complicação. Desde
        smartphones e notebooks até o menor acessório para o seu setup, cada produto passa por
        curadoria antes de chegar até você.
      </p>
      <p>
        Trabalhamos com marcas reconhecidas globalmente e mantemos um time de atendimento sempre
        pronto para ajudar antes, durante e depois da compra.
      </p>
      <h2>Nossa missão</h2>
      <p>Conectar pessoas à tecnologia certa, com transparência, agilidade e preço justo.</p>
    </InstitutionalPage>
  );
}
