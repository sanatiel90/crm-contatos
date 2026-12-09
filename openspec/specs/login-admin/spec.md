# login-admin Specification

## Purpose

Fechar o acesso ao CRM para que só o administrador, com usuário e senha, consiga ver e alterar contatos e anotações, e possa sair quando quiser.

## Requirements

### Requirement: Acesso só com login
O sistema SHALL exigir login para qualquer tela e qualquer operação com dados (ler, cadastrar contato, cadastrar anotação), exceto as telas públicas de login e de cadastro. Quem não estiver logado SHALL ser levado à tela de login e MUST NOT ver nenhum dado.

#### Scenario: Abrir o CRM sem login
- **WHEN** alguém sem login abre o endereço do CRM
- **THEN** a pessoa é levada à tela de login e nenhum contato ou anotação aparece

#### Scenario: Tentar gravar sem login
- **WHEN** alguém sem login tenta cadastrar um contato ou uma anotação (por exemplo, com uma tela que ficou aberta depois de sair)
- **THEN** nada é gravado e a pessoa é levada à tela de login

#### Scenario: Abrir o cadastro sem login
- **WHEN** alguém sem login abre a página de cadastro
- **THEN** a página abre normalmente, sem redirecionar ao login

### Requirement: Tela de login
O sistema SHALL oferecer uma tela de login com os campos Usuário e Senha e o botão "Entrar", seguindo a identidade visual do `design.md`. Podem entrar o administrador e os usuários aprovados. A tela SHALL ter um link para a página de cadastro.

#### Scenario: Entrar com credenciais certas
- **WHEN** a pessoa informa usuário e senha de um acesso permitido (admin ou usuário aprovado) e clica em "Entrar"
- **THEN** o CRM abre com os contatos

#### Scenario: Credencial errada
- **WHEN** a pessoa informa usuário ou senha incorretos (ou deixa em branco)
- **THEN** continua na tela de login com a mensagem "usuário ou senha inválidos", sem indicar qual dos dois está errado

#### Scenario: Já logado abre o login
- **WHEN** uma pessoa já logada abre a tela de login
- **THEN** ela é levada direto ao CRM

#### Scenario: Ir para o cadastro
- **WHEN** a pessoa clica no link de cadastro na tela de login
- **THEN** a página de cadastro abre

### Requirement: Sessão enquanto usa
O sistema SHALL manter a pessoa logada enquanto ela usa o CRM, sem pedir a senha de novo a cada tela ou ação, e SHALL encerrar a sessão automaticamente após 7 dias.

#### Scenario: Continuar logado ao navegar e gravar
- **WHEN** a pessoa logada recarrega a página ou cadastra contatos e anotações
- **THEN** continua logada e nada pede a senha de novo

#### Scenario: Sessão expirada
- **WHEN** passam mais de 7 dias desde o login
- **THEN** o próximo acesso leva à tela de login

### Requirement: Sair
O sistema SHALL mostrar um botão "Sair" dentro do CRM que encerra a sessão e leva à tela de login.

#### Scenario: Clicar em Sair
- **WHEN** a pessoa logada clica em "Sair"
- **THEN** é levada à tela de login e, ao tentar voltar ao CRM, é barrada e levada ao login de novo

### Requirement: Senha nunca exposta
A senha de qualquer usuário MUST NOT aparecer no código nem ser guardada como texto puro: o sistema SHALL guardar apenas uma versão embaralhada (hash). A senha do administrador fica em arquivo de segredos fora do Git; a dos demais, na tabela de usuários, que só o servidor acessa.

#### Scenario: Conferir o que fica guardado
- **WHEN** alguém abre o código, o arquivo de segredos ou a tabela de usuários
- **THEN** encontra apenas versões embaralhadas das senhas, nunca a senha em si

#### Scenario: Segredos fora do Git
- **WHEN** o projeto é versionado
- **THEN** o arquivo com usuário, senha embaralhada e chave da sessão do administrador não entra no Git
