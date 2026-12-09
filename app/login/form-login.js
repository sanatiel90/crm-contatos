"use client";

import Link from "next/link";
import { useActionState } from "react";
import { entrar } from "./actions";

export default function FormLogin() {
  const [estado, acao, entrando] = useActionState(entrar, null);

  return (
    <form action={acao} noValidate className="form">
      <label className="campo">
        <span>Usuário</span>
        <input type="text" name="usuario" autoComplete="username" autoFocus />
      </label>
      <label className="campo">
        <span>Senha</span>
        <input type="password" name="senha" autoComplete="current-password" />
      </label>
      {estado?.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
      <button type="submit" className="botao" disabled={entrando}>
        {entrando ? "Entrando..." : "Entrar"}
      </button>
      <p className="apoio">
        Não tem conta?{" "}
        <Link href="/register" className="link">
          Criar conta
        </Link>
      </p>
    </form>
  );
}
