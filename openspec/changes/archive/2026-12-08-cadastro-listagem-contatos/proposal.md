# Proposal

## Why

O CRM ainda não guarda nenhum dado. Cadastrar e listar contatos é a base de tudo o que vem depois (funil, anotações, painel) e está como primeiro item do `prd.md`.

## What Changes

- Tela inicial com formulário (Nome, Email, Telefone) e botão "Salvar contato".
- Lista de contatos abaixo do formulário: nome, email, telefone e etapa do funil, do mais recente para o mais antigo.
- Ao salvar, o contato aparece na lista na hora, sem recarregar a página, e o formulário é limpo.
- Os contatos ficam guardados no banco (Supabase) e continuam lá depois de fechar e abrir.
- Salvar sem nome é bloqueado com uma mensagem clara.
- Todo contato novo entra na etapa "novo" (a etapa só é exibida; mudar de etapa é a próxima funcionalidade).
- Visual seguindo o `design.md`.
- Marcar "Cadastro e listagem de contatos" como concluído no `prd.md` ao final.

## Capabilities

### New Capabilities
- `contatos`: cadastrar um contato (nome obrigatório, email e telefone opcionais) e listar os contatos salvos com sua etapa do funil.

### Modified Capabilities

## Impact

- `app/page.js` (tela inicial) e novos arquivos de tela/ação em `app/`.
- Nova tabela `contatos` no Supabase (criada uma vez por script SQL).
- `lib/supabase.js` (já existe) passa a ser usado; chaves continuam só no `.env.local`.
- `prd.md`: item marcado como concluído.
- Fora do escopo: editar/excluir contato, mudar etapa, login, busca, paginação.
