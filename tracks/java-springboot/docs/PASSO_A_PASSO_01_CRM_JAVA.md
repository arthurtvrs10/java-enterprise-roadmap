# Passo a Passo — Projeto 01 CRM em Java + Spring Boot

Este guia é para iniciantes.

Não pule etapas.

## Objetivo

Criar uma API REST de clientes.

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
Spring Boot RestController
Spring Boot DTO validation
Spring Data JPA PostgreSQL
Spring Boot Service Repository
Spring Boot exception handler
Spring Boot Pageable
JUnit Mockito Spring Boot
```

## Etapa 1 — Criar projeto

Use Spring Initializr.

Dependências:

```txt
Spring Web
Spring Data JPA
PostgreSQL Driver
Validation
Spring Boot DevTools
Lombok opcional
```

Nome sugerido:

```txt
crm-clientes
```

## Etapa 2 — Configurar banco

Crie `docker-compose.yml` com PostgreSQL.

Depois configure:

```txt
application.yml
```

Campos:

```txt
url
username
password
ddl-auto
show-sql
```

## Etapa 3 — Criar entidade Customer

Campos:

```txt
id
name
cpf
email
phone
status
createdAt
updatedAt
```

Pesquise:

```txt
JPA Entity UUID Spring Boot
JPA Enum mapping
LocalDateTime createdAt updatedAt JPA
```

## Etapa 4 — Criar Repository

Crie:

```txt
CustomerRepository
```

Métodos necessários:

```txt
existsByCpf
existsByEmail
findByNameContainingIgnoreCase
```

## Etapa 5 — Criar DTOs

Crie:

```txt
CreateCustomerRequest
UpdateCustomerRequest
CustomerResponse
```

Use validações:

```txt
@NotBlank
@Email
@Size
```

## Etapa 6 — Criar Service

Crie métodos:

```txt
create
findAll
findById
update
deactivate
```

Regras no service:

- CPF único;
- e-mail único;
- cliente inexistente retorna erro;
- cliente novo começa ativo;
- inativar ao invés de apagar.

## Etapa 7 — Criar Controller

Endpoints:

```txt
POST /customers
GET /customers
GET /customers/{id}
PUT /customers/{id}
DELETE /customers/{id}
```

## Etapa 8 — Criar Exception Handler

Crie erros para:

```txt
CustomerNotFoundException
DuplicatedCpfException
DuplicatedEmailException
```

Padronize resposta de erro.

## Etapa 9 — Testar no Postman

Teste:

- cadastro válido;
- CPF duplicado;
- e-mail duplicado;
- nome vazio;
- busca inexistente;
- paginação.

## Etapa 10 — Criar testes

Comece pelo service.

Testes mínimos:

```txt
deve cadastrar cliente válido
não deve cadastrar CPF duplicado
não deve cadastrar e-mail duplicado
deve lançar erro quando cliente não existir
deve inativar cliente
```

## Etapa 11 — Documentar

Atualize:

```txt
docs/requisitos.md
docs/regras-de-negocio.md
docs/endpoints.md
docs/modelo-banco.md
docs/casos-de-borda.md
docs/aprendizados.md
```

## Etapa 12 — Commit

Exemplos:

```bash
git commit -m "feat(java-customers): create customer entity"
git commit -m "feat(java-customers): add customer creation endpoint"
git commit -m "test(java-customers): add customer service tests"
git commit -m "docs(java-customers): document business rules"
```
