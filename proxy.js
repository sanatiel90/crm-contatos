import { NextResponse } from "next/server";
import { sessaoDoCookieValida, NOME_COOKIE } from "./lib/sessao";

// Primeira barreira: sem login válido, tudo vai para a tela de login.
export function proxy(request) {
  const logado = sessaoDoCookieValida(request.cookies.get(NOME_COOKIE)?.value);
  if (!logado) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

// Não barra login, cadastro nem arquivos internos do Next (CSS, JS, fontes, ícone).
export const config = {
  matcher: ["/((?!(?:login|register)(?:/|$)|_next/static|_next/image|favicon.ico).*)"],
};
