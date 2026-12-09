# Design

## Context

- Next.js 16 (App Router), JavaScript, sem login hoje. Banco é o Supabase, acessado só pelo servidor com a chave secreta (`lib/supabase.js`). Segredos já ficam em `.env.local` (fora do Git).
- No Next 16, o antigo "middleware" chama-se **Proxy** (arquivo `proxy.js` na raiz) e roda antes de cada requisição. A documentação do Next recomenda usá-lo só para checagem rápida; a checagem de verdade deve ficar perto dos dados.
- Gravações usam Server Actions (`app/actions.js`), que são endereços públicos de POST: precisam conferir o login por conta própria.

## Goals / Non-Goals

**Goals:**
- Um único administrador, sessão simples, sem dependências novas.
- Dados protegidos mesmo se alguém chamar uma ação diretamente.

**Non-Goals:**
- Vários usuários, recuperação de senha, bloqueio por tentativas, login social. Fora do `prd.md`.

## Decisions

1. **Segredos em `.env.local`**: `ADMIN_USUARIO`, `ADMIN_SENHA_HASH` e `SESSION_SECRET` (texto aleatório longo). Nada no código. Nomes entram em `.env.local.example` sem valores.
   *Alternativa*: usuário/senha numa tabela do Supabase. Descartada: é só um acesso, tabela seria complexidade sem ganho.

2. **Senha embaralhada com `scrypt` do Node (`node:crypto`)**, com sal aleatório. Formato guardado: `sal:hash` em hexadecimal (sem `$`, que o `.env` poderia interpretar errado). Comparação com `timingSafeEqual`.
   *Alternativa*: bcrypt/argon2. Descartada: exigiria dependência nova; `scrypt` é seguro e já vem no Node.

3. **Script `scripts/gerar-senha.mjs`**: o dono roda `node scripts/gerar-senha.mjs`, digita a senha no terminal (não aparece no chat nem no histórico do Claude), e o script imprime a linha `ADMIN_SENHA_HASH=...` para colar no `.env.local`. O script também sugere uma `SESSION_SECRET` aleatória. Nada é gravado automaticamente.

4. **Sessão em cookie assinado, sem banco**: cookie `sessao` com `expiracao.assinatura`, onde a assinatura é HMAC-SHA256 do prazo usando `SESSION_SECRET`. Opções: `httpOnly`, `sameSite: "lax"`, `secure` em produção, validade de 7 dias. Apenas um usuário, então basta provar "foi assinado por nós e não expirou".
   *Alternativa*: biblioteca `jose`/`iron-session` (citadas na doc do Next). Descartada pela regra de simplicidade; ~30 linhas com `crypto` resolvem.

5. **Três camadas de proteção, todas usando a mesma função `sessaoValida()` em `lib/sessao.js`**:
   - `proxy.js`: sem cookie válido, redireciona para `/login` (matcher exclui `_next/static`, `_next/image`, favicon e `/login`). Primeira barreira, rápida.
   - Página principal (`app/page.js`): confere de novo antes de ler o banco e redireciona se inválida.
   - Server Actions (`salvarContato`, `salvarAnotacao`): conferem antes de gravar; sem login, redirecionam para `/login`.
   Motivo: a doc do Next avisa que o Proxy sozinho não é segurança completa.

6. **Telas e ações**:
   - `app/login/page.js` + `app/login/form-login.js` (formulário com `useActionState`, mesmo padrão dos formulários atuais) e a ação `entrar` em `app/login/actions.js`. Erro único e genérico: "usuário ou senha inválidos". Se o usuário estiver certo mas a senha errada (ou vice‑versa), a mensagem e o trabalho de cálculo são os mesmos.
   - Ação `sair` apaga o cookie e redireciona a `/login`; botão "Sair" no topo da página principal (formulário simples).
   - Visual conforme `design.md` do projeto (cores, Manrope, cantos 10px, sem sombras/gradientes), reaproveitando as classes de `globals.css`.

7. **Fechado por padrão**: se alguma variável de ambiente estiver faltando, o login falha (ninguém entra) em vez de liberar.

## Risks / Trade-offs

- [Sem limite de tentativas] → aceitável para uso pessoal; `scrypt` é lento por natureza, o que já dificulta adivinhação em massa. Pode virar melhoria futura.
- [Cookie sem como "revogar" antes de 7 dias] → "Sair" apaga o cookie no navegador; roubo do cookie é improvável com `httpOnly`. Trocar `SESSION_SECRET` derruba todas as sessões, se precisar.
- [Esquecer de configurar `.env.local`] → o CRM fica trancado (comportamento seguro); a tarefa de teste confere isso.
- [Em produção, o `.env` precisa ser configurado no servidor também] → tratado na etapa "Publicação na internet" do `prd.md`.
