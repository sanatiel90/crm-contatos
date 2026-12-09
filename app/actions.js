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
  const texto = String(formData.get("texto") ?? "").trim();

  if (!texto) {
    return { ok: false, erro: "Escreva a anotação antes de salvar." };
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
