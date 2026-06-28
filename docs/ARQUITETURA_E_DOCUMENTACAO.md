# Arquitetura e documentação

## Documentos recomendados por projeto

Cada projeto pode ter:

```text
docs/
├── arquitetura.md
├── regras-de-negocio.md
├── endpoints.md
├── modelo-banco.md
├── fluxo-principal.md
├── casos-de-borda.md
└── decisoes-tecnicas.md
```

## ADRs

ADR significa Architecture Decision Record.

Use ADR para registrar decisões importantes, por exemplo:

- Por que usar PostgreSQL?
- Por que usar Kafka?
- Por que separar serviço de pagamentos?
- Por que usar Redis para cache?
- Por que usar JWT?

Isso mostra maturidade técnica no GitHub.
