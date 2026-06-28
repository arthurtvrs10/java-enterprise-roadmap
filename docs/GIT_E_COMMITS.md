# Git, branches e commits

## Branches

Usar:

```bash
main
develop
feature/numero-nome-projeto
fix/descricao-do-ajuste
docs/descricao-da-doc
```

Exemplos:

```bash
feature/01-crm-clientes
feature/02-auth-jwt
fix/customer-duplicated-cpf
docs/update-order-readme
```

## Commits

Usar padrão:

```bash
feat: add customer creation endpoint
fix: prevent duplicated cpf
test: add customer service tests
docs: document crm endpoints
refactor: extract validation service
chore: configure docker compose
```

## Pull Request

Mesmo estudando sozinho, abrir PR ajuda a simular ambiente de empresa.

No PR, escrever:

- O que foi feito
- Por que foi feito
- Como testar
- Prints ou exemplos de request
- O que falta melhorar
