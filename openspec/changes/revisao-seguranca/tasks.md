# Tasks

## 1. Segredos

- [x] 1.1 No `.gitignore`, ignorar `.env*` e manter `.env.local.example`; conferir com `git check-ignore .env.production.local` (ignorado) e `git ls-files .env.local.example` (versionado)

## 2. Acesso sem login

- [x] 2.1 Fazer `conferirSenha` recusar hash mal formado; conferir que `"abc:xyz"` retorna falso e que um hash gerado por `gerarHashSenha` continua aceitando a senha certa
- [x] 2.2 Ajustar o `matcher` do `proxy.js`; conferir que sem login `/`, `/usuarios`, `/loginx` e `/registerx` vão para `/login`, e que `/login`, `/register`, CSS e fontes abrem
- [x] 2.3 Criar `supabase/seguranca.sql` com o `revoke` e aplicar no Supabase; conferir que o alerta de função executável sumiu

## 3. Validação

- [x] 3.1 Validar nome, e-mail e telefone em `salvarContato`; conferir que e-mail "maria@" e nome com 101 caracteres não são salvos e que um contato normal é salvo
- [x] 3.2 Validar tamanho e identificador do contato em `salvarAnotacao`; conferir que 5001 caracteres e identificador adulterado não são salvos e que uma anotação normal é salva

## 4. Erros e verificação final

- [x] 4.1 Rodar `npm run build` e `npm start` com o endereço do Supabase trocado por um inválido (só na linha de comando); conferir que as telas mostram apenas mensagens genéricas
- [x] 4.2 Entregar o relatório dos 4 itens (ok ou não, o que foi corrigido, 1 linha de explicação) com "como testar"
