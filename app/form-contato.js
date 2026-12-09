"use client";

import { useActionState, useEffect, useRef } from "react";
import { salvarContato } from "./actions";

export default function FormContato() {
  const [estado, acao, salvando] = useActionState(salvarContato, null);
  const formRef = useRef(null);

  // Limpa os campos só quando o cadastro deu certo.
  useEffect(() => {
    if (estado?.ok) formRef.current?.reset();
  }, [estado]);

  return (
    <form ref={formRef} action={acao} noValidate className="form">
      <label className="campo">
        <span>Nome</span>
        <input type="text" name="nome" autoComplete="off" />
      </label>
      <label className="campo">
        <span>Email</span>
        <input type="email" name="email" autoComplete="off" />
      </label>
      <label className="campo">
        <span>Telefone</span>
        <input type="tel" name="telefone" autoComplete="off" />
      </label>
      {estado?.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
      <button type="submit" className="botao" disabled={salvando}>
        {salvando ? "Salvando..." : "Salvar contato"}
      </button>
    </form>
  );
}
