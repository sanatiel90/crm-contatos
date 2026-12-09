# Proposal

## Why

Hoje o CRM guarda só os dados básicos do contato. Para não esquecer o que foi conversado, cada contato precisa de um histórico de anotações. É o terceiro item do `prd.md` ("Anotações por contato").

## What Changes

- Em cada contato da lista, um botão "Anotações" que abre e fecha a área de anotações daquele contato, na própria página.
- Dentro dela: as anotações já escritas (mais recentes primeiro), cada uma com a data e hora em que foi escrita, em formato legível (ex.: "8 de dezembro de 2026, 14:30").
- Um campo de texto e o botão "Salvar anotação" para adicionar uma nova, sem sair da página; ao salvar, ela aparece na hora e o campo é limpo.
- Anotação vazia (ou só espaços) é bloqueada com mensagem clara.
- As anotações são de um contato só: não aparecem nos outros.
- Ficam guardadas no banco (Supabase) e continuam lá depois de fechar e abrir.
- Nova tabela `anotacoes` criada pelo MCP do Supabase, com o SQL também guardado em `supabase/anotacoes.sql`.
- Marcar "Anotações por contato" como concluído no `prd.md` ao final.

## Capabilities

### New Capabilities
- `anotacoes`: escrever e ler anotações de cada contato, com a data de criação mostrada de forma legível.

### Modified Capabilities

## Impact

- `app/page.js` (lista passa a mostrar as anotações de cada contato), `app/actions.js` (nova ação), novo componente em `app/` para a área de anotações, `app/globals.css` (estilos).
- Nova tabela `anotacoes` no Supabase, ligada a `contatos`.
- `prd.md`: item marcado como concluído.
- Fora do escopo: editar ou excluir anotações, busca, anexos, lembretes, login.
