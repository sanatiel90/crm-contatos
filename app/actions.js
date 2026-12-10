"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "../lib/supabase";
import { sessaoValida } from "../lib/sessao";

// Recebe o formulário, valida o nome e grava o contato no banco.
export async function salvarContato(estadoAnterior, formData) {
  if (!(await sessaoValida())) redirect("/login");

  const nome = String(formData.get("nome") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const telefone = String(formData.get("telefone") ?? "").trim();

  if (!nome) {
    return { ok: false, erro: "Informe o nome do contato para salvar." };
  }
  if (nome.length > 100) {
    return { ok: false, erro: "O nome pode ter no máximo 100 caracteres." };
  }
  if (email.length > 254) {
    return { ok: false, erro: "O email pode ter no máximo 254 caracteres." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, erro: "Informe um email válido ou deixe o campo vazio." };
  }
  if (telefone.length > 30) {
    return { ok: false, erro: "O telefone pode ter no máximo 30 caracteres." };
  }

  const { error } = await supabase
    .from("contatos")
    .insert({ nome, email: email || null, telefone: telefone || null });

  if (error) {
    return { ok: false, erro: "Não foi possível salvar o contato. Tente de novo." };
  }

  // Faz a página reler a lista do banco, sem recarregar.
  revalidatePath("/");
  return { ok: true, erro: null };
}

// Recebe a anotação de um contato, valida o texto e grava no banco.
export async function salvarAnotacao(estadoAnterior, formData) {
  if (!(await sessaoValida())) redirect("/login");

  const contatoId = String(formData.get("contato_id") ?? "");
  // O navegador envia quebra de linha como 2 caracteres; conta como 1.
  const texto = String(formData.get("texto") ?? "").replace(/\r\n/g, "\n").trim();

  if (!texto) {
    return { ok: false, erro: "Escreva a anotação antes de salvar." };
  }
  if (texto.length > 5000) {
    return { ok: false, erro: "A anotação pode ter no máximo 5000 caracteres." };
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(contatoId)) {
    return { ok: false, erro: "Não foi possível salvar a anotação. Tente de novo." };
  }

  const { error } = await supabase
    .from("anotacoes")
    .insert({ contato_id: contatoId, texto });

  if (error) {
    return { ok: false, erro: "Não foi possível salvar a anotação. Tente de novo." };
  }

  revalidatePath("/");
  return { ok: true, erro: null };
}
