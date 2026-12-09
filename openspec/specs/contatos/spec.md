# contatos Specification

## Purpose

Permitir cadastrar contatos e ver todos eles em uma lista, guardados de forma permanente, como base do funil de vendas do CRM.

## Requirements

### Requirement: Cadastrar contato
O sistema SHALL permitir cadastrar um contato informando Nome, Email e Telefone e acionando o botão "Salvar contato". O Nome MUST ser obrigatório; Email e Telefone são opcionais. Todo contato novo SHALL começar na etapa "novo".

#### Scenario: Salvar contato completo
- **WHEN** a pessoa preenche Nome, Email e Telefone e clica em "Salvar contato"
- **THEN** o contato é guardado na etapa "novo"

#### Scenario: Salvar sem nome
- **WHEN** a pessoa clica em "Salvar contato" com o Nome vazio ou só com espaços
- **THEN** nada é guardado e uma mensagem clara avisa que o nome é obrigatório

### Requirement: Atualização imediata da tela
O sistema SHALL mostrar o contato salvo na lista na hora, sem recarregar a página, e SHALL limpar o formulário após um cadastro bem-sucedido.

#### Scenario: Contato aparece na hora
- **WHEN** um contato é salvo com sucesso
- **THEN** ele aparece no topo da lista sem recarregar a página e os campos do formulário ficam vazios

#### Scenario: Erro mantém o que foi digitado
- **WHEN** o salvamento é bloqueado por falta de nome
- **THEN** o que a pessoa já digitou nos outros campos é mantido

### Requirement: Listar contatos
O sistema SHALL listar os contatos mostrando nome, email, telefone e etapa do funil, dos mais recentes para os mais antigos.

#### Scenario: Ordem da lista
- **WHEN** existem vários contatos salvos
- **THEN** o último cadastrado aparece primeiro e o mais antigo por último

#### Scenario: Lista vazia
- **WHEN** ainda não há contatos
- **THEN** a lista mostra um aviso de que nenhum contato foi cadastrado

### Requirement: Persistência dos contatos
O sistema SHALL guardar os contatos em banco de dados, de modo que continuem disponíveis depois de fechar e abrir o navegador ou reiniciar o servidor.

#### Scenario: Dados continuam depois de fechar
- **WHEN** a pessoa cadastra um contato, fecha tudo e abre o sistema de novo
- **THEN** o contato continua na lista

### Requirement: Identidade visual
As telas de contatos SHALL seguir o `design.md` do projeto (cores, fonte Manrope, cantos de 10px, bordas em vez de sombras, etiqueta de etapa com a cor da etapa, sem gradientes nem emojis).

#### Scenario: Etiqueta de etapa
- **WHEN** um contato na etapa "novo" é exibido na lista
- **THEN** a etapa aparece como etiqueta na cor definida para "novo" no `design.md`
