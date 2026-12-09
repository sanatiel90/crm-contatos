import { redirect } from "next/navigation";
import { sessaoValida } from "../../lib/sessao";
import FormLogin from "./form-login";

export const dynamic = "force-dynamic";

export default async function Login() {
  // Quem já está logado vai direto para o CRM.
  if (await sessaoValida()) redirect("/");

  return (
    <main className="pagina pagina-login">
      <h1>Entrar</h1>
      <section className="cartao">
        <FormLogin />
      </section>
    </main>
  );
}
