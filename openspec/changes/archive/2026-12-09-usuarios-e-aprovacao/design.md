# Design

## Context

- O login atual (`archive/2026-12-09-adicionar-login-admin`) tem um único acesso: `ADMIN_USUARIO` + `ADMIN_SENHA_HASH` no `.env.local`, sessão em cookie assinado (`lib/sessao.js`) que só diz "está logado". `proxy.js` barra quem não tem cookie válido; página e ações conferem de novo.
- O banco é o Supabase, acessado só pelo servidor com a chave secreta (`lib/supabase.js`); tabelas têm RLS ligada e sem políticas. Tabelas novas são criadas pelo MCP do Supabase, e o SQL fica em `supabase/` (padrão de `anotacoes.sql`).
- Next 16: `proxy.js` (antigo middleware) é só a primeira barreira; a checagem real fica nas páginas e ações.
- Mudança de escopo: o `prd.md` listava "vários usuários" e "permissões" como fora da primeira versão. Esta mudança substitui isso por decisão do dono.

## Goals / Non-Goals

**Goals:**
- Cadastro aberto, acesso só após aprovação do admin; dois papéis; navbar com as duas páginas.
- Reaproveitar o que já existe (hash `scrypt`, cookie assinado, padrão de formulários).

**Non-Goals:**
- Recusar/excluir usuário, trocar senha, recuperação de senha, e-mail de aviso, contatos separados por usuário, mais papéis além de admin/usuário.

## Decisions

1. **O admin continua no `.env.local`, fora da tabela.** `ADMIN_USUARIO` e `ADMIN_SENHA_HASH` seguem valendo e esse acesso tem papel `admin`. A página Usuários mostra o admin como primeira linha (aprovado), montada a partir do `.env`. *Alternativa:* copiar o admin para a tabela. Descartada: duplicaria o segredo e criaria dois lugares para trocar a senha.

2. **Tabela `usuarios`** (migração pelo MCP, nome sugerido `criar_usuarios`):
   `id uuid` (PK), `usuario text` (único, sem diferenciar maiúsculas, via índice em `lower(usuario)`), `senha_hash text` (mesmo formato `sal:hash`), `papel text` (`admin` | `usuario`, padrão `usuario`), `estado text` (`pendente` | `aprovado`, padrão `pendente`), `criado_em timestamptz`. RLS ligada e sem políticas (só o servidor acessa). A coluna `papel` já existe para evolução, mesmo que na prática só o admin do `.env` seja `admin` agora. O padrão pendente vive no banco, assim nenhum caminho de código cria usuário já aprovado por engano.

3. **Sessão passa a dizer quem é e o papel.** O cookie `sessao` vira `payload.assinatura`, onde o payload (base64url) tem `usuario`, `papel` e `prazo`, assinado com HMAC como hoje. `lib/sessao.js` ganha `lerSessao()` (devolve `{ usuario, papel }` ou `null`); `sessaoValida()` continua existindo. O proxy só confere assinatura/prazo; páginas e ações usam `lerSessao()` para o papel. Sessões antigas (formato antigo) ficam inválidas: o admin precisará entrar de novo uma vez. Como não há exclusão de usuário, o cookie assinado de 7 dias não precisa reconsultar o banco.

4. **Login** (`entrar`): normaliza o usuário (minúsculas, sem espaços nas pontas). Se for o `ADMIN_USUARIO`, confere o hash do `.env`; senão, busca na tabela. Sempre roda o `scrypt` (com hash falso quando o usuário não existe) para o tempo não revelar quem existe. Senha certa + `pendente` → mensagem "Seu cadastro ainda aguarda aprovação do administrador." (só aparece com a senha certa, para não vazar quem existe). Qualquer outro erro → "Usuário ou senha inválidos." Falta de configuração continua fechando o acesso.

5. **Cadastro** (`/register`, ação `cadastrar`): usuário de 3 a 30 caracteres (letras, números, `.`, `_`, `-`), senha de no mínimo 8 e repetição igual (mesma regra do script de senha). Recusa o `ADMIN_USUARIO` (sem diferenciar maiúsculas); duplicado é pego pelo índice único do banco, e vira "usuário já está em uso". Guarda só o hash. Não faz login automático: mostra "cadastro enviado, aguarde a aprovação".

6. **Páginas e proteção**:
   - `/register` fica pública: o `matcher` do `proxy.js` passa a excluir também `register`. Quem já está logado que abre `/register` ou `/login` vai ao CRM.
   - `/usuarios` (`app/usuarios/page.js`): confere sessão e `papel === "admin"`; senão redireciona para `/`. Lista pendentes primeiro e depois aprovados.
   - Ação `aprovarUsuario(id)` (`app/usuarios/actions.js`): confere sessão e papel admin **dentro da ação** antes de atualizar `estado = 'aprovado'` e `revalidatePath`. Só atualiza linhas ainda pendentes.

7. **Navbar** (`app/navbar.js`, componente de servidor): recebe a página ativa e o papel; mostra "Contatos", "Usuários" (só admin) e o botão "Sair" (que sai do topo da página principal e vai para a navbar). Renderizada por `app/page.js` e `app/usuarios/page.js`, não pelo layout, porque layouts não rodam de novo a cada navegação e a checagem de sessão tem de ficar nas páginas. Visual conforme `design.md` do projeto (cores, Manrope, bordas, sem sombras).

8. **Documentos**: `prd.md` muda "Login de administrador" para refletir usuários e aprovação e remove "Vários usuários" e "Permissões" da lista de fora do escopo.

## Risks / Trade-offs

- [Cadastro aberto pode ser enchido de pendentes por robôs] → sem captcha nem limite agora (uso pessoal); o admin só aprova quem reconhece. Melhoria futura: limite de tentativas ou captcha.
- [Sem recusar/excluir, pendentes indesejados ficam na lista] → fora do pedido; fácil de acrescentar depois.
- [Papel dentro do cookie assinado] → não dá para adulterar sem a `SESSION_SECRET`; trocar o papel de alguém só passa a valer no próximo login.
- [Admin duplicado] → o cadastro bloqueia o nome do admin do `.env`, então ninguém "rouba" esse usuário.
- [Migração] → a tabela é nova, não mexe em dados existentes. Sessões atuais caem e exigem novo login (esperado).
