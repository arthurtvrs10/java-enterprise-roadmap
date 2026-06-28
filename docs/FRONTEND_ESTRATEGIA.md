# Estratégia de Frontend

## Preciso fazer frontend?

Sim. A vaga é Full Stack, então é importante provar que você sabe construir uma interface funcional consumindo sua API.

Mas você não precisa fazer frontend bonito.

## O que o frontend precisa provar?

O frontend precisa demonstrar que você sabe:

- Criar rotas
- Fazer login
- Guardar token JWT
- Proteger telas
- Enviar token no header Authorization
- Criar formulários
- Validar campos
- Exibir loading
- Exibir erros
- Exibir estado vazio
- Listar dados em tabela
- Paginar
- Filtrar
- Criar, editar e excluir dados
- Organizar componentes
- Usar TypeScript corretamente

## Stack recomendada

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- React Hook Form
- Zod
- Axios ou Fetch
- CSS Modules ou Tailwind simples
- Vitest
- Cypress

## Organização sugerida

```txt
apps/web-admin/
├── src/
│   ├── app/
│   ├── pages/
│   │   ├── Login/
│   │   ├── Dashboard/
│   │   ├── Customers/
│   │   ├── Products/
│   │   └── Orders/
│   ├── components/
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Table/
│   │   ├── Modal/
│   │   └── Layout/
│   ├── services/
│   ├── hooks/
│   ├── routes/
│   ├── types/
│   └── main.tsx
├── package.json
└── Dockerfile
```

## Telas obrigatórias

### Login

- Campo de e-mail
- Campo de senha
- Botão entrar
- Mensagem de erro
- Loading

### Clientes

- Tabela
- Busca por nome
- Filtro por status
- Paginação
- Criar cliente
- Editar cliente
- Inativar cliente

### Produtos

- Tabela
- Filtro por categoria
- Filtro por estoque
- Criar produto
- Editar produto
- Atualizar estoque

### Pedidos

- Criar pedido
- Selecionar cliente
- Selecionar produtos
- Calcular total
- Exibir status
- Cancelar pedido

### Dashboard

- Total de pedidos
- Total vendido
- Ticket médio
- Produtos mais vendidos
- Filtro por período

## Regra principal

Frontend simples, funcional e técnico.

Não gaste energia com aparência até dominar o fluxo completo.
