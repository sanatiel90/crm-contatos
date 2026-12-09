"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  NOME_COOKIE,
  DURACAO_SEGUNDOS,
  conferirSenha,
  criarSessao,
  gerarHashSenha,
} from "../../lib/sessao";
import { supabase } from "../../lib/supabase";

const ERRO = "Usuário ou senha inválidos.";
const ERRO_PENDENTE = "Seu cadastro ainda aguarda aprovação do administrador.";

// Hash de mentira, só para gastar o mesmo tempo quando o usuário não existe.
const HASH_FALSO = gerarHashSenha("senha-de-mentira");

// Confere usuário e senha. Se algo faltar na configuração, ninguém entra.
// Entram o administrador (do .env.local) e usuários aprovados (da tabela).
export async function entrar(estadoAnterior, formData) {
  const usuario = String(formData.get("usuario") ?? "").trim().toLowerCase();
  const senha = String(formData.get("senha") ?? "");

  const { ADMIN_USUARIO, ADMIN_SENHA_HASH, SESSION_SECRET } = process.env;
  if (!ADMIN_USUARIO || !ADMIN_SENHA_HASH || !SESSION_SECRET) {
    return { erro: ERRO };
  }

  let papel = null;
  let estado = null;
  let hash = HASH_FALSO;

  if (usuario === ADMIN_USUARIO.trim().toLowerCase()) {
    papel = "admin";
    estado = "aprovado";
    hash = ADMIN_SENHA_HASH;
  } else if (usuario) {
    const { data } = await supabase
      .from("usuarios")
      .select("senha_hash, papel, estado")
      .eq("usuario", usuario) // o cadastro sempre guarda em minúsculas
      .maybeSingle();
    if (data) {
      papel = data.papel;
      estado = data.estado;
      hash = data.senha_hash;
    }
  }

  // Sempre confere a senha, para o tempo de resposta não revelar se o usuário existe.
  const senhaOk = conferirSenha(senha, hash);
  if (!senhaOk || !papel) {
    return { erro: ERRO };
  }
  // O aviso de pendente só aparece com a senha certa.
  if (estado !== "aprovado") {
    return { erro: ERRO_PENDENTE };
  }

  const jar = await cookies();
  jar.set(NOME_COOKIE, criarSessao(usuario, papel), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DURACAO_SEGUNDOS,
  });
  redirect("/");
}

// Apaga o login e volta para a tela de entrada.
export async function sair() {
  const jar = await cookies();
  jar.delete(NOME_COOKIE);
  redirect("/login");
}
