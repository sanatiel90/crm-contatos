# Proposal

## Why

Hoje qualquer pessoa com o endereço do CRM vê e altera todos os contatos e anotações. O CRM tem dados de clientes e precisa ficar fechado: só o administrador (uma única pessoa) deve entrar.

## What Changes

- Nova tela de login (usuário e senha) para o único administrador.
- Sem login, nenhuma tela e nenhum dado funciona: qualquer tentativa (inclusive gravar contato ou anotação) cai no login.
- Credencial errada mostra "usuário ou senha inválidos".
- Credencial certa abre o CRM e mantém a pessoa logada enquanto usa.
- Botão "Sair" dentro do CRM encerra o acesso.
- Usuário e senha são definidos pelo dono do projeto em arquivo de segredos (`.env.local`, fora do Git). A senha fica guardada só de forma embaralhada (hash), nunca em texto puro nem no código.
- Marcar "Login de administrador" como concluído no `prd.md` ao final.

Fora do escopo: vários usuários, cadastro, "esqueci minha senha", permissões (ver `prd.md`).

## Capabilities

### New Capabilities
- `login-admin`: acesso protegido por usuário e senha de um único administrador, com sessão e botão "Sair".

### Modified Capabilities
<!-- Nenhuma: os requisitos de contatos e anotações não mudam, apenas passam a exigir login. -->

## Impact

- Código novo: tela `/login`, ações de entrar e sair, funções de senha/sessão, proxy que barra quem não está logado, botão "Sair" na página principal.
- Ações existentes (`salvarContato`, `salvarAnotacao`) e a página principal passam a conferir o login também.
- Sem dependências novas (usa o `crypto` do próprio Node).
- Segredos novos em `.env.local` (e nomes em `.env.local.example`): usuário, hash da senha e chave da sessão.
- Um pequeno script local para o dono gerar o hash da senha sem passá-la pelo chat.
