-- Tabela de anotações por contato. Já aplicada no Supabase pelo MCP (migração "criar_anotacoes").
create table if not exists anotacoes (
  id uuid primary key default gen_random_uuid(),
  contato_id uuid not null references contatos(id) on delete cascade,
  texto text not null,
  criado_em timestamptz not null default now()
);

create index if not exists anotacoes_contato_id_idx on anotacoes (contato_id);

-- Sem políticas: só o servidor (chave secreta) acessa a tabela.
alter table anotacoes enable row level security;
