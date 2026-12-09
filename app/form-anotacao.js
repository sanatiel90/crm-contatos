"use client";

import { useActionState, useEffect, useRef } from "react";
import { salvarAnotacao } from "./actions";

export default function FormAnotacao({ contatoId }) {
  const [estado, acao, salvando] = useActionState(salvarAnotacao, null);
  const formRef = useRef(null);

  // Limpa o campo só quando a anotação foi salva.
  useEffect(() => {
    if (estado?.ok) formRef.current?.reset();
  }, [estado]);

  return (
    <form ref={formRef} action={acao} noValidate className="form">
      <input type="hidden" name="contato_id" value={contatoId} />
      <label className="campo">
        <span>Nova anotação</span>
        <textarea name="texto" rows={3} />
      </label>
      {estado?.erro && (
        <p className="erro" role="alert">
          {estado.erro}
        </p>
      )}
      <button type="submit" className="botao" disabled={salvando}>
        {salvando ? "Salvando..." : "Salvar anotação"}
      </button>
    </form>
  );
}
