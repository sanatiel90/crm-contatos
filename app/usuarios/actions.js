"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { lerSessao } from "../../lib/sessao";

// Só o administrador aprova. Só muda quem ainda está pendente.
export async function aprovarUsuario(formData) {
  const sessao = await lerSessao();
  if (!sessao) redirect("/login");
  if (sessao.papel !== "admin") redirect("/");

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await supabase
    .from("usuarios")
    .update({ estado: "aprovado" })
    .eq("id", id)
    .eq("estado", "pendente");

  revalidatePath("/usuarios");
}
