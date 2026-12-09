"use client";

import Link from "next/link";
import { useActionState } from "react";
import { cadastrar } from "./actions";

export default function FormRegister() {
  const [estado, acao, enviando] = useActionState(cadastrar, null);

  if (estado?.ok) {
    return (
      <div className="form">
        <p role="status">
          <strong>Cadastro enviado.</strong> Aguarde a aprovação do administrador para entrar.
        </p>
        <Link href="/login" className="link">
          Ir para o login
        </Link>
      </div>
    );
  }

  return (
    <form action={acao} noValidate className="form">
      <label className="campo">
        <span>Usuário</span>
        <input type="text" name="usuario" autoComplete="username" autoFocus />
      </label>
      <label className="campo">
        <span>Senha</span>
        <input type="password" name="senha" autoComplete="new-password" />
      </label>
      <label className="campo">
        <span>Repita a senha</span>
        <input type="password" name="repetir" autoComplete="new-password" />
      </label>
      {estado?.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
      <button type="submit" className="botao" disabled={enviando}>
        {enviando ? "Enviando..." : "Criar conta"}
      </button>
      <p className="apoio">
        Já tem conta?{" "}
        <Link href="/login" className="link">
          Entrar
        </Link>
      </p>
    </form>
  );
}
