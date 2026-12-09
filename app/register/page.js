import { redirect } from "next/navigation";
import { sessaoValida } from "../../lib/sessao";
import FormRegister from "./form-register";

export const dynamic = "force-dynamic";

export default async function Register() {
  // Quem já está logado vai direto para o CRM.
  if (await sessaoValida()) redirect("/");

  return (
    <main className="pagina pagina-login">
      <h1>Criar conta</h1>
      <section className="cartao">
        <FormRegister />
      </section>
    </main>
  );
}
