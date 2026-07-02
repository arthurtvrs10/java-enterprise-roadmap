# Padrão Frontend

O frontend compartilhado deve ser simples e funcional.

## Telas base

- Login
- Dashboard
- Clientes
- Produtos
- Pedidos

## Componentes mínimos

- Button
- Input
- Select
- Table
- Modal
- Alert
- Loading
- EmptyState
- Pagination
- Layout
- ProtectedRoute

## Estados obrigatórios

Toda tela que busca dados deve tratar:

- loading;
- erro;
- lista vazia;
- sucesso.

## Validação

Use:

- React Hook Form
- Zod

## API

Centralize chamadas em:

```txt
src/services/api.ts
```

## Auth

Guardar token e enviar:

```txt
Authorization: Bearer TOKEN
```

## Regra

Não focar em beleza. Focar em fluxo funcionando.
