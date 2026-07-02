# Passo a Passo Frontend Iniciante

Este frontend é compartilhado entre as trilhas Java e Node/NestJS.

## Objetivo

Criar um painel administrativo simples para consumir as APIs.

Telas iniciais:

- Login
- Dashboard
- Clientes
- Produtos
- Pedidos

## Etapa 0 — O que estudar antes

Pesquise:

```txt
React official docs components props state
React Router protected routes
React Hook Form Zod validation
TanStack Query CRUD
Axios Authorization Bearer token
Vite React TypeScript
```

## Etapa 1 — Criar app

```bash
npm create vite@latest web-admin
```

Escolha:

```txt
React
TypeScript
```

## Etapa 2 — Organizar pastas

```txt
src/
├── components/
├── pages/
├── services/
├── hooks/
├── routes/
├── types/
└── main.tsx
```

## Etapa 3 — Criar service API

Crie:

```txt
src/services/api.ts
```

Configure:

```txt
VITE_API_URL
Authorization Bearer token
```

## Etapa 4 — Criar tela de login

Campos:

- e-mail;
- senha;
- botão entrar;
- loading;
- erro.

## Etapa 5 — Criar rotas protegidas

Pesquise:

```txt
React Router protected route JWT
```

## Etapa 6 — Criar tela de clientes

Funcionalidades:

- listar;
- buscar;
- paginar;
- criar;
- editar;
- inativar.

## Etapa 7 — Criar tela de produtos

Funcionalidades:

- listar;
- filtrar;
- criar;
- editar;
- estoque.

## Etapa 8 — Criar tela de pedidos

Funcionalidades:

- selecionar cliente;
- selecionar produtos;
- calcular total;
- criar pedido;
- cancelar pedido.

## Etapa 9 — Estados obrigatórios

Toda tela deve ter:

```txt
loading
erro
lista vazia
sucesso
```

## Etapa 10 — Não focar em beleza

Visual suficiente:

```txt
Header
Sidebar
Tabela
Formulário
Botões
Paginação
Mensagem de erro
Mensagem de sucesso
```
