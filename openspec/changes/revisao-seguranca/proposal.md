# Proposal

## Why

O CRM vai ser publicado na internet e guarda dados de contatos. Antes disso, foi feita uma revisão em 4 itens (segredos, acesso sem login, validação de formulários, mensagens de erro).

## Resultado da revisão

| Item | Situação | O que fazer |
|---|---|---|
| 1. Segredos no código | OK. Nenhuma senha ou chave no código nem no histórico do Git; `.env.local` está fora do Git. | Só prevenção: o `.gitignore` passa a ignorar qualquer `.env*`, menos o exemplo. |
| 2. Acesso sem login | OK nas telas e nos dados (páginas e ações conferem o login; tabelas com RLS e sem políticas). Há 3 brechas de borda. | Fechar as 3 (abaixo). |
| 3. Validação de formulários | NÃO OK em parte. Nome, anotação vazia e cadastro já são conferidos; faltam formato do e-mail, limite de tamanho e identificador do contato. | Adicionar validação simples no servidor. |
| 4. Erros expondo detalhes | OK. Todas as mensagens são fixas e genéricas; erros do banco não chegam à tela. | Nada no código; confirmar com teste no modo de produção. |

## What Changes

- Senha: um hash mal formado (ex.: `ADMIN_SENHA_HASH` colado errado) hoje faz **qualquer senha ser aceita** (testado). Passa a recusar.
- Porteiro (`proxy.js`): hoje libera qualquer endereço que *começa* com `login` ou `register`. Passa a liberar só essas duas telas.
- Banco: a função `rls_auto_enable` aparece como executável por visitantes (alerta do Supabase). Retirar essa permissão.
- Contato: nome até 100 caracteres, e-mail (se preenchido) em formato válido e até 254, telefone até 30.
- Anotação: até 5000 caracteres e identificador de contato válido.
- `.gitignore`: cobrir todos os arquivos `.env*`.
- Sem mudanças de visual ou de funcionalidade; as novas mensagens usam o mesmo espaço de erro que já existe.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `login-admin`: senha guardada em formato inválido nunca libera o acesso.
- `contatos`: novas conferências antes de salvar.
- `anotacoes`: novas conferências antes de salvar.

## Impact

- Código: `lib/sessao.js`, `proxy.js`, `app/actions.js`, `.gitignore`.
- Banco: um comando de permissão no Supabase, registrado em `supabase/seguranca.sql`.
- Sem dependências novas. Dados já salvos não são alterados.
