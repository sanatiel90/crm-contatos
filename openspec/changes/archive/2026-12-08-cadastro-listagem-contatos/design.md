# Design

## Context

Projeto Next.js 16 (App Router, JavaScript) com `@supabase/supabase-js` já instalado e `lib/supabase.js` pronto (usa `SUPABASE_URL` e `SUPABASE_SECRET_KEY` do `.env.local`, só no servidor). `app/layout.js` já carrega a Manrope e `app/globals.css` já tem as cores do `design.md` como variáveis. A `app/page.js` é só uma tela de boas-vindas. Ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Caminho mais curto do formulário ao banco, sem API separada.
- Lista atualizada na hora, sem recarregar a página.

**Non-Goals:**
- Login, edição, exclusão, mudança de etapa, busca e paginação.
- Atualização em tempo real entre abas ou pessoas.

## Decisions

1. **Server Action em vez de rota de API.** Um arquivo `app/actions.js` (`"use server"`) recebe o formulário, valida e grava no Supabase. Alternativa: rota `/api/contatos` com `fetch` — mais código e mais peças para o mesmo resultado.
2. **Atualizar a lista com `revalidatePath("/")`.** A página é um Server Component que lê os contatos no banco; após gravar, a própria Server Action pede para a página ser relida e o Next devolve a lista nova na mesma resposta, sem recarregar. Alternativa: guardar a lista no navegador e atualizar à mão — duplica o estado e pode divergir do banco.
3. **Formulário num Client Component pequeno** (`app/form-contato.js`) com `useActionState`: mostra a mensagem de erro retornada pela ação e limpa os campos (`form.reset()`) só em caso de sucesso. Usa `noValidate` e validação no servidor, para a mensagem ser a nossa e a regra valer mesmo se chamarem a ação direto.
4. **Tabela `contatos`**: `id` (uuid), `nome` (texto, obrigatório), `email` e `telefone` (texto, opcionais), `etapa` (texto, padrão `novo`, restrito às 4 etapas do PRD), `criado_em` (data/hora, padrão agora). Criada uma vez por um script SQL guardado no repositório (`supabase/contatos.sql`) e executado no editor SQL do Supabase. RLS ligada sem políticas: só a chave secreta do servidor acessa. A lista ordena por `criado_em` decrescente.
5. **Sem validar formato de email/telefone** nesta etapa: o pedido só exige nome. Nome é "aparado" (trim) antes de checar.
6. **Estilo**: classes em `app/globals.css` usando as variáveis existentes; etiqueta de etapa com as cores do `design.md` (novo `#64748B`); botão azul-cobalto com hover `#1E40AF`; sem sombras, gradientes ou emojis.

## Risks / Trade-offs

- [Server Actions aceitam POST direto, sem login ainda] → Aceito: login é item futuro do PRD; validação do nome fica no servidor.
- [A chave secreta ignora RLS] → Fica só em código de servidor e no `.env.local` (fora do Git); nunca importada em Client Component.
- [Tabela precisa existir antes de testar] → Passo explícito nas tarefas, com o SQL pronto.
