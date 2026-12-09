# usuarios-e-aprovacao Specification

## Purpose

Permitir que novas pessoas peçam acesso ao CRM por conta própria e que somente o administrador decida quem entra, com dois papéis: admin e usuário.

## Requirements

### Requirement: Papéis
O sistema SHALL ter dois papéis: `admin` e `usuario`. O usuário "admin" já existente SHALL ter o papel admin. Todo cadastro novo SHALL ter o papel `usuario`.

#### Scenario: Admin existente
- **WHEN** o usuário já configurado como administrador entra
- **THEN** ele tem o papel admin e acessa a página Usuários

#### Scenario: Cadastro novo é usuário comum
- **WHEN** alguém conclui o cadastro
- **THEN** o papel dessa pessoa é `usuario`

### Requirement: Cadastro de novos usuários
O sistema SHALL oferecer uma página pública de cadastro com Usuário, Senha e a repetição da senha. Todo cadastro bem-sucedido SHALL ficar com o estado "pendente".

#### Scenario: Cadastro concluído
- **WHEN** a pessoa preenche usuário, senha (mínimo 8 caracteres) e repetição iguais, e envia
- **THEN** o cadastro é guardado como pendente e a pessoa vê a mensagem de que aguarda aprovação do administrador

#### Scenario: Dados inválidos
- **WHEN** o usuário está vazio, a senha tem menos de 8 caracteres ou as senhas não são iguais
- **THEN** nada é guardado e uma mensagem clara explica o problema

#### Scenario: Usuário já existe
- **WHEN** a pessoa tenta se cadastrar com um usuário já cadastrado ou igual ao do administrador (sem diferenciar maiúsculas)
- **THEN** nada é guardado e a mensagem informa que o usuário já está em uso

### Requirement: Pendente não entra
O sistema SHALL impedir o acesso de usuários pendentes ao CRM.

#### Scenario: Login de pendente
- **WHEN** um usuário pendente informa usuário e senha corretos
- **THEN** não entra e vê a mensagem de que o cadastro ainda aguarda aprovação

### Requirement: Aprovação pelo administrador
O sistema SHALL permitir que somente o admin aprove usuários pendentes, a partir da página Usuários. Após a aprovação, o usuário SHALL conseguir entrar.

#### Scenario: Admin aprova
- **WHEN** o admin clica em "Aprovar" num usuário pendente
- **THEN** o usuário passa a "aprovado" na lista e consegue entrar com sua senha

#### Scenario: Não-admin tenta aprovar
- **WHEN** um usuário comum tenta abrir a página Usuários ou acionar a aprovação
- **THEN** nada é alterado e ele é levado de volta aos Contatos

### Requirement: Página Usuários
O sistema SHALL ter uma página interna "Usuários" que lista todos os usuários com nome, papel e estado (pendente ou aprovado), mostrando primeiro os pendentes.

#### Scenario: Ver a lista
- **WHEN** o admin abre a página Usuários
- **THEN** vê todos os usuários com papel e estado, e o botão "Aprovar" nos pendentes

### Requirement: Link entre cadastro e login
A página de cadastro SHALL ter um link para o login, para quem já tem conta.

#### Scenario: Ir para o login
- **WHEN** a pessoa clica no link de login na página de cadastro
- **THEN** a tela de login abre
