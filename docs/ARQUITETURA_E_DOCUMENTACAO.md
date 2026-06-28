# Arquitetura e Documentação

## Diagramas

Use Mermaid para criar diagramas simples.

Exemplo de arquitetura:

```mermaid
flowchart LR
    Frontend --> Gateway
    Gateway --> AuthService
    Gateway --> CustomerService
    Gateway --> ProductService
    Gateway --> OrderService
    OrderService --> Kafka
    Kafka --> NotificationService
    CustomerService --> PostgreSQL
    ProductService --> PostgreSQL
    OrderService --> PostgreSQL
```

## ADR

ADR significa Architecture Decision Record.

Use ADR para explicar decisões importantes.

Exemplo:

- Por que escolhi PostgreSQL?
- Por que usei JWT?
- Por que usei Kafka?
- Por que criei um frontend centralizado?
- Por que usei Redis?

Cada decisão deve ficar documentada em `docs/decisoes-tecnicas.md`.
