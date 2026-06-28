# Git e Commits

## Branches

Use uma branch por entrega:

```bash
feature/01-crm-backend
feature/02-auth-backend
feature/web-admin-auth
feature/06-kafka-orders
fix/customer-validation
docs/update-readme
```

## Commits bons

```bash
feat(customer): create customer entity and repository
feat(customer): add customer registration endpoint
test(customer): add service validation tests
docs(customer): document business rules
fix(customer): prevent duplicated cpf registration
```

## Commits ruins

```bash
teste
arrumei
final
mudanças
commit
```

## Padrão recomendado

Use Conventional Commits:

- `feat:` nova funcionalidade
- `fix:` correção
- `test:` testes
- `docs:` documentação
- `refactor:` refatoração
- `chore:` manutenção
- `ci:` pipeline
