# Spec Delta

## ADDED Requirements

### Requirement: Conferir os dados do contato
O sistema SHALL conferir os dados no servidor antes de salvar: nome com até 100 caracteres, e-mail (quando preenchido) no formato nome@dominio.algo e com até 254, telefone com até 30. Com dado inválido, nada é guardado e uma mensagem clara explica o problema.

#### Scenario: E-mail inválido
- **WHEN** a pessoa salva um contato com o e-mail "maria@"
- **THEN** nada é guardado e a mensagem pede um e-mail válido

#### Scenario: Texto longo demais
- **WHEN** o nome, o e-mail ou o telefone passa do limite
- **THEN** nada é guardado e a mensagem diz qual campo está longo demais
