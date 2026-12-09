# Tasks

## 1. Senha e sessão (base)

- [x] 1.1 Criar `lib/sessao.js` com: gerar/conferir hash `scrypt` (`sal:hash`), criar/validar cookie assinado de 7 dias, e `sessaoValida()`. Verificar com um teste rápido em Node: hash certo confere, senha errada não, cookie adulterado ou expirado é recusado.
- [x] 1.2 Criar `scripts/gerar-senha.mjs` que pede a senha no terminal e imprime `ADMIN_SENHA_HASH=...` e uma `SESSION_SECRET` aleatória. Verificar rodando o script: a senha digitada não é impressa e a saída contém só o hash.
- [x] 1.3 Atualizar `.env.local.example` com `ADMIN_USUARIO`, `ADMIN_SENHA_HASH` e `SESSION_SECRET` (sem valores) e comentários explicando como gerar. Verificar que `.env.local` continua ignorado pelo Git (`git check-ignore .env.local`).

## 2. Entrar e sair

- [x] 2.1 Criar `app/login/actions.js` com `entrar` (confere usuário e senha, grava o cookie, vai ao CRM; erro único "usuário ou senha inválidos"; fechado se faltar variável) e `sair` (apaga o cookie, vai ao login). Verificar com credencial errada e certa pelo formulário.
- [x] 2.2 Criar `app/login/page.js` e `app/login/form-login.js` (Usuário, Senha, botão "Entrar", mensagem de erro) no visual do `design.md`; quem já está logado é levado ao CRM. Verificar no navegador que a tela segue as cores e a fonte do projeto.
- [x] 2.3 Adicionar o botão "Sair" no topo de `app/page.js`, com estilo em `app/globals.css`. Verificar que aparece no CRM e desconecta ao clicar.

## 3. Fechar o acesso

- [x] 3.1 Criar `proxy.js` na raiz que redireciona para `/login` quem não tem sessão válida (matcher exclui arquivos estáticos e `/login`). Verificar abrindo `/` sem login: cai no login.
- [x] 3.2 Conferir `sessaoValida()` no início de `app/page.js` e de `salvarContato` e `salvarAnotacao` em `app/actions.js`, redirecionando ao login se inválida. Verificar: após "Sair" em outra aba, tentar salvar contato/anotação na aba antiga não grava nada e leva ao login.

## 4. Configuração do dono e entrega

- [x] 4.1 Orientar o dono (sem a senha passar pelo chat) a rodar `node scripts/gerar-senha.mjs` e preencher `.env.local`; aguardar o aviso dele de que fez. Verificar que `.env.local` não aparece em `git status`.
- [x] 4.2 Rodar o roteiro de teste completo e conferir cada passo: (a) sem login, abrir `/` e ver o login; (b) senha errada e usuário errado mostram "usuário ou senha inválidos"; (c) senha certa entra, recarregar mantém logado e cadastrar contato/anotação funciona; (d) "Sair" volta ao login e `/` fica bloqueado de novo.
- [x] 4.3 Marcar "Login de administrador" como concluído em `prd.md` (`- [x]`) e entregar o "como testar" ao dono, com a explicação em 2 frases de por que guardar a senha embaralhada importa.
