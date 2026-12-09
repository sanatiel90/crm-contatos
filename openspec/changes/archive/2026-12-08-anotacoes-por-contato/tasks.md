# Tasks

## 1. Banco de dados

- [x] 1.1 Criar a tabela `anotacoes` (id, contato_id com chave estrangeira para `contatos` e `on delete cascade`, texto, criado_em, índice em `contato_id`, RLS ligada sem políticas) usando o MCP do Supabase (`apply_migration`). Verificar: `list_tables` mostra `anotacoes` com RLS ligada.
- [x] 1.2 Salvar o mesmo SQL em `supabase/anotacoes.sql`. Verificar: o arquivo existe e bate com o que foi aplicado.

## 2. Salvar e listar

- [x] 2.1 Adicionar `salvarAnotacao` em `app/actions.js`: valida o texto (com trim), grava com o `contato_id`, chama `revalidatePath("/")` e retorna mensagem clara se estiver vazio ou se o banco falhar. Verificar: texto vazio não grava nada e retorna a mensagem; texto válido cria uma linha ligada ao contato.
- [x] 2.2 Criar `app/form-anotacao.js` (Client Component) com campo de texto, botão "Salvar anotação", mensagem de erro e limpeza do campo só após sucesso. Verificar: após salvar o campo fica vazio; com erro mantém o que foi digitado.
- [x] 2.3 Alterar `app/page.js`: ler as anotações (mais recentes primeiro), agrupar por contato e, em cada contato, mostrar `<details>` "Anotações" com a lista (texto + data legível em pt-BR, fuso America/Sao_Paulo), aviso quando não há anotações e o formulário. Verificar: cada contato mostra só as suas anotações, com data e hora legíveis.

## 3. Visual

- [x] 3.1 Adicionar os estilos em `app/globals.css` conforme o `design.md` (borda, 10px, cores, botão cobalto, sem sombras/gradientes/emojis) e ajustar o item da lista para a área de anotações ocupar a largura toda. Verificar: conferir a tela no navegador contra o `design.md`.

## 4. Fechamento

- [x] 4.1 Teste de ponta a ponta com `npm run dev`: abrir um contato, escrever e salvar uma anotação (aparece na hora com a data, campo limpa), tentar vazia (mensagem), conferir que outro contato não mostra a anotação, parar o servidor e abrir de novo (anotação continua). Verificar: os comportamentos funcionam e `npm run build` passa.
- [x] 4.2 Marcar "Anotações por contato" como `[x]` no `prd.md`. Verificar: o item aparece marcado.
- [x] 4.3 Escrever na resposta final o "como testar". Verificar: texto entregue ao final.
