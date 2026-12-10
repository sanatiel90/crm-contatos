-- Ajuste de segurança. Já aplicado no Supabase pelo MCP (migração "revogar_execucao_rls_auto_enable").
-- Visitantes e usuários não precisam executar esta função; o gatilho automático continua funcionando.
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
