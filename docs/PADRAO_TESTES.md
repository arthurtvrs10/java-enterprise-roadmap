# Padrão de Testes

## Tipos de teste

### Unitário

Testa uma regra isolada.

Exemplo:

- não permitir CPF duplicado;
- calcular total do pedido;
- bloquear estoque negativo.

### Integração

Testa partes juntas.

Exemplo:

- service + repository + banco;
- API + banco.

### E2E/API

Testa o fluxo HTTP.

Exemplo:

```txt
POST /customers
GET /customers/{id}
```

## O que testar em todo projeto

- caminho feliz;
- dados inválidos;
- duplicidade;
- recurso inexistente;
- usuário sem permissão;
- casos de borda.

## Ferramentas

Java:

- JUnit
- Mockito
- MockMvc
- Testcontainers

Node:

- Jest
- Supertest
- Testcontainers

Frontend:

- Vitest
- Testing Library
- Cypress
