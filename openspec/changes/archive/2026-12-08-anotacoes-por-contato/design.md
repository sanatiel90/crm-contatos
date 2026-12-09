# Design

## Context

Segue o mesmo desenho da funcionalidade de contatos: Next.js 16 (App Router), Server Actions, `lib/supabase.js` (chave secreta só no servidor) e estilos em `app/globals.css`. A `app/page.js` já lê os contatos e os lista; `app/actions.js` já tem `salvarContato`. Ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Abrir, ler e escrever anotações na própria lista, sem trocar de página.
- Mínimo de peças novas.

**Non-Goals:**
- Editar/excluir anotações, busca, paginação, login, tempo real.

## Decisions

1. **Tabela `anotacoes`** (criada pelo MCP do Supabase, SQL também salvo em `supabase/anotacoes.sql`): `id` (uuid), `contato_id` (uuid, obrigatório, referência a `contatos(id)` com `on delete cascade`), `texto` (texto, obrigatório), `criado_em` (timestamptz, padrão agora). Índice em `contato_id`. RLS ligada sem políticas, como em `contatos`: só a chave secreta do servidor acessa.
2. **Ler tudo numa consulta só.** `app/page.js` busca todas as anotações (mais recentes primeiro) numa segunda consulta e agrupa por `contato_id` antes de renderizar. Alternativa: buscar ao clicar em cada contato — exige API/ação extra e estado no navegador. Para um autônomo com poucos contatos, uma consulta basta.
3. **Abrir/fechar com `<details>`/`<summary>` nativo do HTML**, dentro de cada item da lista, com o texto "Anotações". Sem JavaScript extra, sem estado. Como a página é relida após salvar (decisão 4), o `<details>` aberto continua aberto, pois o React preserva o elemento.
4. **Server Action `salvarAnotacao`** em `app/actions.js`: recebe `contato_id` (campo oculto) e `texto`, aplica `trim`, recusa vazio com mensagem, grava e chama `revalidatePath("/")`. Valida no servidor, como em `salvarContato`.
5. **Formulário em Client Component pequeno** (`app/form-anotacao.js`) com `useActionState`, igual ao `form-contato.js`: mostra o erro e limpa o campo só em caso de sucesso.
6. **Data legível** formatada no servidor com `Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeStyle: "short", timeZone: "America/Sao_Paulo" })`, evitando diferença entre servidor e navegador. Fuso fixo é suposição (uso individual no Brasil); fica anotada.
7. **Estilo**: novas classes em `app/globals.css` com as variáveis existentes; só bordas, sem sombras, gradientes ou emojis. O item da lista hoje é uma linha flex (dados + etapa); a área de anotações fica abaixo, ocupando a largura toda.

## Risks / Trade-offs

- [Carregar todas as anotações a cada visita] → Aceito: poucos dados na primeira versão; paginar fica para quando for preciso.
- [Server Actions aceitam POST direto, sem login] → Aceito: login é item futuro do PRD; validação fica no servidor.
- [`contato_id` inexistente] → A chave estrangeira recusa e a ação devolve mensagem de erro genérica.
- [Fuso fixo em America/Sao_Paulo] → Simples e previsível; ajustável se o uso mudar.
