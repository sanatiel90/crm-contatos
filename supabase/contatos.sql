-- Tabela de contatos do CRM. Rode uma vez no editor SQL do Supabase.
create table if not exists contatos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text,
  telefone text,
  etapa text not null default 'novo'
    check (etapa in ('novo', 'em contato', 'proposta', 'cliente')),
  criado_em timestamptz not null default now()
);

-- Sem políticas: só o servidor (chave secreta) acessa a tabela.
alter table contatos enable row level security;
