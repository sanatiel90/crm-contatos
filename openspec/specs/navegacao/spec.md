# navegacao Specification

## Purpose

Dar a quem está logado uma barra de navegação simples para ir entre as páginas internas do CRM e sair.

## Requirements

### Requirement: Navbar nas páginas internas
O sistema SHALL mostrar, em todas as páginas internas, uma barra de navegação com os links "Contatos" e "Usuários" e o botão "Sair", destacando a página atual. O link "Usuários" SHALL aparecer só para o admin. A navbar MUST NOT aparecer nas telas de login e cadastro.

#### Scenario: Navegar entre páginas
- **WHEN** o admin clica em "Usuários" ou em "Contatos" na navbar
- **THEN** a página correspondente abre e o link da página atual fica destacado

#### Scenario: Usuário comum
- **WHEN** um usuário comum aprovado está logado
- **THEN** a navbar mostra "Contatos" e "Sair", sem o link "Usuários"

#### Scenario: Telas públicas
- **WHEN** alguém abre a tela de login ou de cadastro
- **THEN** a navbar não aparece
