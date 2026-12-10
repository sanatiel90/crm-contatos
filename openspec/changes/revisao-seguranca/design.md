# Design

## Context

Todo acesso ao banco é feito no servidor com a chave secreta. Cada página e ação confere o login por conta própria; o `proxy.js` é só a primeira barreira. Ver `proposal.md`.

## Goals / Non-Goals

**Goals:** corrigir o que a revisão achou, com o menor código possível.

**Non-Goals:** mudar visual ou funcionalidade; limite de tentativas de login; páginas de erro personalizadas; revalidar dados já salvos.

## Decisions

- **Validação só no servidor, com `if` simples em `app/actions.js`.** É onde não dá para burlar. Sem biblioteca e sem `maxLength` nos campos, para não mudar a tela.
- **E-mail com checagem básica** (`algo@algo.algo`, sem espaços). **Telefone só com limite de tamanho**, porque cada pessoa escreve de um jeito.
- **Senha:** `conferirSenha` só aceita hash com 128 caracteres hexadecimais, o formato que `gerarHashSenha` produz.
- **Proxy:** a exceção do `matcher` passa a exigir o nome completo da rota (`login` ou `register` seguido de `/` ou fim).
- **Banco:** `revoke execute on function public.rls_auto_enable() from public, anon, authenticated;`. Ela é um gatilho de eventos (não dá para chamar de verdade pela API) e continua funcionando sem a permissão.
- **Erros:** nada a mudar. Em produção o Next.js esconde o texto de erros inesperados; só o modo `dev` mostra detalhes, e ele não deve ser publicado.

## Risks / Trade-offs

- [Matcher errado trancar o login ou os arquivos do site] → testar `/login`, `/register`, CSS e fontes depois da mudança.
- [Os limites barrarem um dado legítimo] → limites folgados.
- [O alerta "RLS sem políticas" continua no Supabase] → é intencional: só o servidor acessa as tabelas.
