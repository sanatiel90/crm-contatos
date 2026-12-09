-- Tabela de usuários (cadastro com aprovação). Já aplicada no Supabase pelo MCP (migração "criar_usuarios").
-- O administrador NÃO fica aqui: ele vem do .env.local.
create table if not exists usuarios (
  id uuid primary key default gen_random_uuid(),
  usuario text not null,
  senha_hash text not null, -- senha embaralhada ("sal:hash"), nunca a senha
  papel text not null default 'usuario' check (papel in ('admin', 'usuario')),
  estado text not null default 'pendente' check (estado in ('pendente', 'aprovado')),
  criado_em timestamptz not null default now()
);

-- Usuário único, sem diferenciar maiúsculas de minúsculas.
create unique index if not exists usuarios_usuario_lower_idx on usuarios (lower(usuario));

-- Sem políticas: só o servidor (chave secreta) acessa a tabela.
alter table usuarios enable row level security;
