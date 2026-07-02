# Passo a Passo — Projeto 01 CRM em Node.js + NestJS

Este guia é para iniciantes.

Não pule etapas.

## Objetivo

Criar uma API REST de clientes usando NestJS, Prisma e PostgreSQL.

Funcionalidades:

- cadastrar cliente;
- listar clientes;
- buscar cliente por ID;
- editar cliente;
- inativar cliente;
- validar CPF e e-mail únicos;
- paginar resultados.

## Etapa 0 — O que estudar antes

Pesquise:

```txt
NestJS first steps
NestJS modules controllers providers
NestJS DTO validation class-validator
NestJS ValidationPipe
Prisma NestJS PostgreSQL
Prisma migrate dev
NestJS exception filter
NestJS Jest service test
```

## Etapa 1 — Criar projeto

```bash
nest new backend
```

Escolha npm ou pnpm.

## Etapa 2 — Instalar dependências

```bash
npm install @nestjs/config
npm install class-validator class-transformer
npm install prisma @prisma/client
npm install bcrypt
npm install --save-dev @types/bcrypt
```

## Etapa 3 — Configurar Prisma

```bash
npx prisma init
```

Configure `.env`:

```txt
DATABASE_URL="postgresql://roadmap:roadmap@localhost:5432/crm_clientes"
```

## Etapa 4 — Criar model Customer

No `schema.prisma`:

```txt
Customer
id
name
cpf
email
phone
status
createdAt
updatedAt
```

Depois rode:

```bash
npx prisma migrate dev
```

## Etapa 5 — Criar PrismaService

Pesquise:

```txt
NestJS PrismaService
```

Crie um provider para acessar o Prisma Client.

## Etapa 6 — Criar módulo de customers

```bash
nest g module customers
nest g controller customers
nest g service customers
```

## Etapa 7 — Criar DTOs

Crie:

```txt
create-customer.dto.ts
update-customer.dto.ts
```

Use:

```txt
@IsNotEmpty
@IsEmail
@IsString
```

## Etapa 8 — Configurar ValidationPipe

No `main.ts`:

```txt
ValidationPipe
whitelist
forbidNonWhitelisted
transform
```

## Etapa 9 — Criar service

Métodos:

```txt
create
findAll
findOne
update
deactivate
```

Regras:

- CPF único;
- e-mail único;
- cliente inexistente retorna NotFoundException;
- duplicidade retorna ConflictException;
- cliente novo começa ativo.

## Etapa 10 — Criar controller

Endpoints:

```txt
POST /customers
GET /customers
GET /customers/:id
PATCH /customers/:id
DELETE /customers/:id
```

## Etapa 11 — Testar no Postman

Teste:

- cadastro válido;
- CPF duplicado;
- e-mail duplicado;
- body inválido;
- busca inexistente;
- paginação.

## Etapa 12 — Criar testes

Use Jest.

Testes mínimos:

```txt
deve cadastrar cliente válido
não deve cadastrar CPF duplicado
não deve cadastrar e-mail duplicado
deve lançar NotFoundException
deve inativar cliente
```

## Etapa 13 — Documentar

Atualize:

```txt
docs/requisitos.md
docs/regras-de-negocio.md
docs/endpoints.md
docs/modelo-banco.md
docs/casos-de-borda.md
docs/aprendizados.md
```

## Etapa 14 — Commit

Exemplos:

```bash
git commit -m "feat(node-customers): create customer module"
git commit -m "feat(node-customers): add customer creation endpoint"
git commit -m "test(node-customers): add customer service tests"
git commit -m "docs(node-customers): document business rules"
```
