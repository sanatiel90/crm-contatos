import Link from "next/link";
import { sair } from "./login/actions";

// Barra das páginas internas. "ativa" é "contatos" ou "usuarios".
export default function Navbar({ ativa, papel }) {
  return (
    <nav className="navbar">
      <div className="navbar-links">
        <Link href="/" className={ativa === "contatos" ? "navbar-link ativo" : "navbar-link"}>
          Contatos
        </Link>
        {papel === "admin" && (
          <Link
            href="/usuarios"
            className={ativa === "usuarios" ? "navbar-link ativo" : "navbar-link"}
          >
            Usuários
          </Link>
        )}
      </div>
      <form action={sair}>
        <button type="submit" className="botao-sair">
          Sair
        </button>
      </form>
    </nav>
  );
}
