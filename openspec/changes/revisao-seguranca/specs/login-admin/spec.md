# Spec Delta

## ADDED Requirements

### Requirement: Configuração inválida não libera acesso
O sistema MUST recusar o login quando a senha embaralhada guardada estiver ausente ou em formato inválido.

#### Scenario: Hash mal formado
- **WHEN** a senha embaralhada guardada está incompleta ou foi copiada errado e alguém tenta entrar com qualquer senha
- **THEN** o acesso é negado com a mensagem "usuário ou senha inválidos"
