# Spec Delta

## ADDED Requirements

### Requirement: Conferir a anotação
O sistema SHALL conferir no servidor, antes de salvar, que a anotação tem até 5000 caracteres e aponta para um identificador de contato válido. Caso contrário, nada é guardado e a pessoa vê uma mensagem sem detalhes internos.

#### Scenario: Anotação longa demais
- **WHEN** a pessoa salva uma anotação com mais de 5000 caracteres
- **THEN** nada é guardado e a mensagem informa o limite

#### Scenario: Contato inválido
- **WHEN** chega um pedido de anotação com o identificador do contato ausente ou adulterado
- **THEN** nada é guardado e aparece a mensagem genérica de falha ao salvar
