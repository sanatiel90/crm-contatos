# Tasks

## 1. Banco e sessão

- [x] 1.1 Criar a tabela `usuarios` pelo MCP do Supabase (migração `criar_usuarios`: colunas, check de `papel` e `estado`, índice único em `lower(usuario)`, RLS ligada sem políticas) e salvar o SQL em `supabase/usuarios.sql`. Verificar pelo MCP: a tabela existe, um insert sem `estado` fica `pendente`, e um duplicado com outra caixa é recusado (apagar os testes depois).
- [x] 1.2 Atualizar `lib/sessao.js`: cookie com `usuario`, `papel` e `prazo` assinados, `lerSessao()` e `sessaoValida()` baseada nela. Verificar com teste rápido em Node: cookie válido devolve usuário e papel; adulterado, expirado e formato antigo são recusados.

## 2. Login e cadastro

- [x] 2.1 Atualizar a ação `entrar` em `app/login/actions.js` para aceitar o admin do `.env` (papel admin) e usuários aprovados da tabela, bloquear pendentes com a mensagem de aprovação, e manter "Usuário ou senha inválidos." nos demais erros. Verificar: admin entra; usuário inexistente e senha errada dão a mesma mensagem; pendente com senha certa vê a mensagem de aguardar.
- [x] 2.2 Criar `app/register/page.js`, `form-register.js` e a ação `cadastrar` (validações da spec, recusa o usuário do admin e duplicados, guarda só o hash como pendente, sem login automático). Verificar: cadastro válido cria linha `pendente` com hash (não a senha) no banco; senha curta, senhas diferentes e usuário repetido mostram mensagem clara.
- [x] 2.3 Adicionar os links entre as telas ("Criar conta" no login, "Já tenho conta" no cadastro) e liberar `/register` no `proxy.js`; quem já está logado e abre login/cadastro vai ao CRM. Verificar abrindo `/register` sem login (abre) e `/` sem login (cai no login), e clicando nos dois links.

## 3. Aprovação e navegação

- [x] 3.1 Criar `app/usuarios/page.js` (só admin; lista admin do `.env`, pendentes primeiro, depois aprovados, com papel e estado) e `app/usuarios/actions.js` com `aprovarUsuario` (confere admin dentro da ação e só atualiza pendentes). Verificar: admin aprova um pendente e ele passa a entrar; usuário comum aprovado abrindo `/usuarios` volta para `/`.
- [x] 3.2 Criar `app/navbar.js` (Contatos, Usuários só para admin, Sair, link da página atual destacado) e usá-la em `app/page.js` e `app/usuarios/page.js`, movendo o botão "Sair" para ela, com estilos em `app/globals.css` no visual do `design.md`. Verificar no navegador: admin vê as duas páginas e navega; usuário comum não vê "Usuários"; login e cadastro não têm navbar; "Sair" desconecta.

## 4. Documentos e fechamento

- [x] 4.1 Atualizar o `prd.md` (funcionalidade de usuários com aprovação e papéis; remover "Vários usuários" e "Permissões" de "NÃO entra") e `.env.local.example` se algo mudar. Verificar relendo o `prd.md` sem contradições.
- [x] 4.2 Rodar o roteiro completo e conferir: cadastrar → tentar entrar pendente (bloqueado) → admin entra e aprova → usuário aprovado entra e não vê "Usuários" → acesso direto a `/usuarios` por usuário comum é barrado → sair; e sem login `/` e `/usuarios` caem no login. Entregar o "como testar" ao dono.
