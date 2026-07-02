# Padrão de Banco de Dados

## Nomes

Use nomes claros.

Exemplo:

```txt
customers
products
orders
order_items
users
roles
```

## Campos comuns

Entidades principais devem ter:

```txt
id
created_at
updated_at
```

Quando fizer sentido:

```txt
deleted_at
status
created_by
updated_by
```

## Constraints

Use constraints para garantir integridade:

- e-mail único;
- CPF único;
- SKU único;
- foreign keys;
- campos obrigatórios.

## Dinheiro

Evite float/double para dinheiro.

Java:

```txt
BigDecimal
```

Node/Prisma:

```txt
Decimal
```

## Soft delete

Quando houver histórico importante, prefira inativar ao invés de apagar.

Exemplo:

```txt
status = INACTIVE
deleted_at = now()
```

## Migrations

Cada mudança de banco deve ser versionada.

Java:

- Flyway
- Liquibase

Node:

- Prisma Migrate
- TypeORM migrations
