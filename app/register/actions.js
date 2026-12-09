"use server";

import { supabase } from "../../lib/supabase";
import { gerarHashSenha } from "../../lib/sessao";

// Cria um cadastro novo. Fica sempre pendente até o administrador aprovar.
export async function cadastrar(estadoAnterior, formData) {
  const usuario = String(formData.get("usuario") ?? "").trim().toLowerCase();
  const senha = String(formData.get("senha") ?? "");
  const repetir = String(formData.get("repetir") ?? "");

  if (!/^[a-z0-9._-]{3,30}$/.test(usuario)) {
    return {
      ok: false,
      erro: "O usuário precisa ter de 3 a 30 caracteres: letras, números, ponto, hífen ou sublinhado.",
    };
  }
  if (senha.length < 8) {
    return { ok: false, erro: "A senha precisa ter pelo menos 8 caracteres." };
  }
  if (senha !== repetir) {
    return { ok: false, erro: "As senhas não são iguais." };
  }

  const jaEmUso = { ok: false, erro: "Esse usuário já está em uso. Escolha outro." };
  if (usuario === String(process.env.ADMIN_USUARIO ?? "").trim().toLowerCase()) {
    return jaEmUso;
  }

  // Papel e estado ficam nos padrões do banco: "usuario" e "pendente".
  const { error } = await supabase
    .from("usuarios")
    .insert({ usuario, senha_hash: gerarHashSenha(senha) });

  if (error) {
    if (error.code === "23505") return jaEmUso;
    return { ok: false, erro: "Não foi possível concluir o cadastro. Tente de novo." };
  }
  return { ok: true, erro: null };
}
