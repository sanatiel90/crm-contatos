import { redirect } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { lerSessao } from "../../lib/sessao";
import Navbar from "../navbar";
import { aprovarUsuario } from "./actions";

export const dynamic = "force-dynamic";

export default async function Usuarios() {
  const sessao = await lerSessao();
  if (!sessao) redirect("/login");
  if (sessao.papel !== "admin") redirect("/");

  const { data, error } = await supabase
    .from("usuarios")
    .select("id, usuario, papel, estado, criado_em")
    .order("criado_em", { ascending: true });

  const lista = data ?? [];
  const pendentes = lista.filter((u) => u.estado === "pendente");
  const aprovados = lista.filter((u) => u.estado === "aprovado");
  // O administrador vem do .env.local e não está na tabela.
  const todos = [
    ...pendentes,
    { id: "admin-env", usuario: process.env.ADMIN_USUARIO, papel: "admin", estado: "aprovado" },
    ...aprovados,
  ];

  return (
    <main className="pagina">
      <Navbar ativa="usuarios" papel={sessao.papel} />
      <h1>Usuários</h1>

      <section className="cartao">
        {error ? (
          <p className="erro">Não foi possível carregar os usuários.</p>
        ) : (
          <ul className="lista">
            {todos.map((u) => (
              <li key={u.id} className="item">
                <div className="item-topo">
                  <div>
                    <strong>{u.usuario}</strong>
                    <div className="apoio">{u.papel === "admin" ? "Administrador" : "Usuário"}</div>
                  </div>
                  {u.estado === "pendente" ? (
                    <form action={aprovarUsuario} className="acao-usuario">
                      <input type="hidden" name="id" value={u.id} />
                      <span className="etapa etapa-em-contato">pendente</span>
                      <button type="submit" className="botao">
                        Aprovar
                      </button>
                    </form>
                  ) : (
                    <span className="etapa etapa-cliente">aprovado</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
