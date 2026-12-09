import { redirect } from "next/navigation";
import { supabase } from "../lib/supabase";
import { lerSessao } from "../lib/sessao";
import Navbar from "./navbar";
import FormContato from "./form-contato";
import FormAnotacao from "./form-anotacao";

// Sempre ler do banco, para a lista refletir o que está salvo.
export const dynamic = "force-dynamic";

// Data legível, ex.: "8 de dezembro de 2026 às 14:30".
const formatarData = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

export default async function Home() {
  // Sem login, não lê nada do banco.
  const sessao = await lerSessao();
  if (!sessao) redirect("/login");

  const { data: contatos, error } = await supabase
    .from("contatos")
    .select("id, nome, email, telefone, etapa")
    .order("criado_em", { ascending: false });

  // Todas as anotações numa consulta só, agrupadas por contato.
  const { data: anotacoes } = await supabase
    .from("anotacoes")
    .select("id, contato_id, texto, criado_em")
    .order("criado_em", { ascending: false });

  const porContato = {};
  for (const a of anotacoes ?? []) {
    (porContato[a.contato_id] ??= []).push(a);
  }

  return (
    <main className="pagina">
      <Navbar ativa="contatos" papel={sessao.papel} />
      <h1>Contatos</h1>

      <section className="cartao">
        <h2>Novo contato</h2>
        <FormContato />
      </section>

      <section className="cartao">
        <h2>Lista de contatos</h2>
        {error ? (
          <p className="erro">Não foi possível carregar os contatos.</p>
        ) : contatos.length === 0 ? (
          <p className="apoio">Nenhum contato cadastrado ainda.</p>
        ) : (
          <ul className="lista">
            {contatos.map((c) => {
              const notas = porContato[c.id] ?? [];
              return (
                <li key={c.id} className="item">
                  <div className="item-topo">
                    <div>
                      <strong>{c.nome}</strong>
                      <div className="apoio">{c.email || "Sem email"}</div>
                      <div className="apoio">{c.telefone || "Sem telefone"}</div>
                    </div>
                    <span className={`etapa etapa-${c.etapa.replace(" ", "-")}`}>
                      {c.etapa}
                    </span>
                  </div>

                  <details className="anotacoes">
                    <summary>Anotações ({notas.length})</summary>
                    <div className="anotacoes-corpo">
                      {notas.length === 0 ? (
                        <p className="apoio">Nenhuma anotação ainda.</p>
                      ) : (
                        <ul className="notas">
                          {notas.map((n) => (
                            <li key={n.id} className="nota">
                              <p className="nota-data">
                                {formatarData.format(new Date(n.criado_em))}
                              </p>
                              <p className="nota-texto">{n.texto}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                      <FormAnotacao contatoId={c.id} />
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
