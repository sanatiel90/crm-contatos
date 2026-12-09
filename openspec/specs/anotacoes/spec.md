# anotacoes Specification

## Purpose

Permitir registrar e consultar o histórico de anotações de cada contato, com a data em que cada uma foi escrita.

## Requirements

### Requirement: Abrir as anotações de um contato
O sistema SHALL oferecer, em cada contato da lista, um botão "Anotações" que mostra ou esconde as anotações daquele contato na mesma página.

#### Scenario: Abrir anotações
- **WHEN** a pessoa clica em "Anotações" em um contato
- **THEN** aparecem as anotações desse contato e o campo para escrever uma nova

#### Scenario: Contato sem anotações
- **WHEN** a pessoa abre um contato que ainda não tem anotações
- **THEN** a área mostra um aviso de que não há anotações e o campo para escrever

### Requirement: Adicionar anotação
O sistema SHALL permitir escrever uma anotação de texto e salvá-la pelo botão "Salvar anotação" sem sair da página. O texto MUST ser obrigatório.

#### Scenario: Salvar anotação
- **WHEN** a pessoa escreve um texto e clica em "Salvar anotação"
- **THEN** a anotação aparece na hora no topo das anotações do contato, sem recarregar a página, e o campo fica vazio

#### Scenario: Anotação vazia
- **WHEN** a pessoa clica em "Salvar anotação" com o campo vazio ou só com espaços
- **THEN** nada é guardado e uma mensagem clara avisa que a anotação não pode ficar vazia

### Requirement: Data de cada anotação
O sistema SHALL registrar a data e hora em que cada anotação foi escrita e mostrá-las em formato legível em português.

#### Scenario: Data visível
- **WHEN** uma anotação é exibida
- **THEN** ela mostra a data e hora em que foi escrita, por exemplo "8 de dezembro de 2026, 14:30"

### Requirement: Anotações separadas por contato
O sistema SHALL mostrar em cada contato somente as anotações escritas para ele, da mais recente para a mais antiga.

#### Scenario: Isolamento
- **WHEN** existem anotações nos contatos A e B
- **THEN** o contato A mostra só as suas anotações e o contato B só as dele

### Requirement: Persistência das anotações
O sistema SHALL guardar as anotações em banco de dados, de modo que continuem disponíveis depois de fechar e abrir o navegador ou reiniciar o servidor.

#### Scenario: Anotação continua depois de fechar
- **WHEN** a pessoa salva uma anotação, fecha tudo e abre o sistema de novo
- **THEN** a anotação continua no contato, com a mesma data

### Requirement: Identidade visual
A área de anotações SHALL seguir o `design.md` do projeto (cores, fonte Manrope, cantos de 10px, bordas em vez de sombras, sem gradientes nem emojis).

#### Scenario: Visual
- **WHEN** a área de anotações é exibida
- **THEN** usa as cores, bordas e botão azul-cobalto definidos no `design.md`
