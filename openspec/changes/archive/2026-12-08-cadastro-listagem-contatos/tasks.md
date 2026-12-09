# Tasks

## 1. Banco de dados

- [x] 1.1 Criar `supabase/contatos.sql` com a tabela `contatos` (id, nome, email, telefone, etapa padrão `novo`, criado_em) e RLS ligada. Verificar: o arquivo existe e o SQL roda no editor SQL do Supabase sem erro.
- [x] 1.2 Executar o SQL no Supabase (a pessoa roda; a chave não sai do `.env.local`). Verificar: a tabela `contatos` aparece no painel do Supabase.

## 2. Salvar e listar

- [x] 2.1 Criar `app/actions.js` com a Server Action que valida o nome (com trim), grava no Supabase e chama `revalidatePath("/")`; retorna mensagem de erro clara se o nome estiver vazio ou se o banco falhar. Verificar: salvar sem nome não grava nada e retorna a mensagem; salvar com nome grava uma linha na tabela.
- [x] 2.2 Criar `app/form-contato.js` (Client Component) com campos Nome, Email, Telefone, botão "Salvar contato", mensagem de erro e limpeza do formulário só após sucesso. Verificar: após salvar, os campos ficam vazios; com erro, os campos mantêm o que foi digitado.
- [x] 2.3 Reescrever `app/page.js` para ler os contatos (mais recentes primeiro) e exibir formulário + lista com nome, email, telefone e etiqueta de etapa, com aviso quando a lista está vazia. Verificar: contatos salvos aparecem em ordem decrescente de criação.

## 3. Visual

- [x] 3.1 Adicionar os estilos em `app/globals.css` conforme o `design.md` (cores, Manrope, 10px, bordas, etiqueta de etapa, hover do botão). Verificar: conferir a tela no navegador contra o `design.md` (sem sombras, gradientes ou emojis).

## 4. Fechamento

- [x] 4.1 Teste de ponta a ponta com `npm run dev`: cadastrar contato (aparece na hora, formulário limpa), tentar sem nome (mensagem), parar o servidor, abrir de novo (contato continua). Verificar: os três comportamentos funcionam e `npm run build` passa.
- [x] 4.2 Marcar "Cadastro e listagem de contatos" como `[x]` no `prd.md`. Verificar: o item aparece marcado.
- [x] 4.3 Escrever na resposta final o caminho do dado do formulário ao banco em 3 frases e o "como testar". Verificar: texto entregue ao final.
