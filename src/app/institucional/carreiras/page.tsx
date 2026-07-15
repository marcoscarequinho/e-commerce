import { InstitutionalPage } from "@/components/institutional-page";

export const metadata = { title: "Trabalhe conosco" };

export default function CarreirasPage() {
  return (
    <InstitutionalPage title="Trabalhe conosco">
      <p>
        Estamos sempre em busca de pessoas apaixonadas por tecnologia e experiência do cliente
        para fazer parte do time Voltix.
      </p>
      <h2>Vagas abertas</h2>
      <p>No momento não há vagas abertas, mas envie seu currículo para carreiras@voltix.com.br e entraremos em contato.</p>
    </InstitutionalPage>
  );
}
