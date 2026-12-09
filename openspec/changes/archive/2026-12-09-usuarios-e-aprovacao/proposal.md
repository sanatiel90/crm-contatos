# Proposal

## Why

Hoje só existe um acesso, definido no `.env.local`. Quem precisa usar o CRM não tem como pedir acesso, e o dono não tem como decidir quem entra. Queremos que as pessoas se cadastrem sozinhas, mas só entrem depois que o administrador aprovar.

## What Changes

- O usuário já existente (`ADMIN_USUARIO`) passa a ter o papel **admin**. Existem dois papéis: `admin` e `usuario`.
- Nova página pública de cadastro (`/register`): nome de usuário e senha. Todo cadastro novo fica **pendente** e não consegue entrar.
- Nova página interna **Usuários** (`/usuarios`): lista os cadastros e permite ao admin **aprovar** os pendentes. Só o admin acessa e aprova.
- Login passa a aceitar o admin e também usuários aprovados. Usuário pendente vê uma mensagem clara de que aguarda aprovação.
- Nova **navbar** nas páginas internas, com as duas páginas: Contatos e Usuários, e o botão "Sair".
- Login e cadastro ganham links um para o outro.
- Nova tabela `usuarios` no Supabase, criada pelo MCP, com a senha só em forma embaralhada (hash).
- O `prd.md` diz que vários usuários e permissões ficam fora da primeira versão: ele será atualizado para refletir esta decisão.

Fora do escopo: recusar/excluir usuários, trocar ou recuperar senha, e separar contatos por usuário (todos os aprovados veem os mesmos contatos).

## Capabilities

### New Capabilities
- `usuarios-e-aprovacao`: cadastro de novos usuários, estado pendente/aprovado, papéis admin e usuário, e a página onde o admin aprova.
- `navegacao`: barra de navegação das páginas internas.

### Modified Capabilities
- `login-admin`: a tela de login passa a aceitar vários usuários (admin e aprovados), bloqueia pendentes e linka para o cadastro; a regra de senha embaralhada passa a valer também para usuários da tabela.

## Impact

- Banco: nova tabela `usuarios` (migração pelo MCP do Supabase) e novo arquivo em `supabase/`.
- Código: `lib/sessao.js` (a sessão passa a guardar quem é e o papel), `app/login/actions.js`, `proxy.js`, `app/page.js`, páginas novas `app/register`, `app/usuarios`, navbar compartilhada, `app/globals.css`.
- Sem dependências novas.
- Documentos: `prd.md` atualizado.
