# Fontes Oficiais de Estudo

Use este documento como base para saber onde estudar.

Sempre dê preferência para documentação oficial.

## Base comum

### GitHub Actions

Fonte:

```txt
https://docs.github.com/actions/get-started/quickstart
```

Estude quando chegar em CI/CD.

Pesquise dentro da documentação:

```txt
workflow
jobs
steps
push
pull_request
```

### Docker

Fonte:

```txt
https://docs.docker.com/get-started/
https://docs.docker.com/compose/gettingstarted/
```

Estude quando precisar rodar PostgreSQL, Redis ou Kafka localmente.

Pesquise:

```txt
container
image
volume
network
docker compose
```

### PostgreSQL

Fonte:

```txt
https://www.postgresql.org/docs/current/tutorial.html
```

Estude antes dos projetos 01, 04 e 05.

Pesquise:

```txt
CREATE TABLE
PRIMARY KEY
FOREIGN KEY
SELECT
INSERT
UPDATE
DELETE
JOIN
```

## Java + Spring Boot

### Spring Boot

Fonte:

```txt
https://spring.io/guides/gs/spring-boot
https://docs.spring.io/spring-boot/index.html
```

Estude antes do Projeto 01 Java.

Pesquise:

```txt
Controller
Service
Repository
Spring Initializr
REST API
```

### JUnit

Fonte:

```txt
https://docs.junit.org/current/user-guide/
```

Estude antes do Projeto 10 ou quando começar testes.

Pesquise:

```txt
@Test
assertEquals
assertThrows
BeforeEach
```

## Node.js + NestJS

### NestJS

Fonte:

```txt
https://docs.nestjs.com/
```

Estude antes do Projeto 01 Node/NestJS.

Pesquise:

```txt
modules
controllers
providers
dependency injection
pipes
guards
exception filters
```

### Prisma

Fonte:

```txt
https://www.prisma.io/docs/getting-started
https://docs.nestjs.com/recipes/prisma
```

Estude antes de usar banco no NestJS.

Pesquise:

```txt
schema.prisma
model
migrate dev
PrismaClient
relations
```

### Jest

Fonte:

```txt
https://jestjs.io/docs/getting-started
```

Estude antes do Projeto 10 Node/NestJS.

Pesquise:

```txt
describe
it
expect
mock
beforeEach
```

## Frontend

### React

Fonte:

```txt
https://react.dev/learn
```

Estude antes de criar `apps/web-admin`.

Pesquise:

```txt
components
props
state
events
conditional rendering
lists
forms
```

### TypeScript

Fonte:

```txt
https://www.typescriptlang.org/docs/handbook/intro.html
```

Estude junto com React e NestJS.

Pesquise:

```txt
types
interfaces
functions
classes
generics
narrowing
```

## Arquitetura e mensageria

### Apache Kafka

Fonte:

```txt
https://kafka.apache.org/quickstart/
https://kafka.apache.org/documentation/
```

Estude somente depois de terminar API, banco, auth e pedidos.

Pesquise:

```txt
topic
producer
consumer
consumer group
event
message
```

### Redis

Fonte:

```txt
https://redis.io/docs/
```

Estude antes de cache, filas e sessões.

Pesquise:

```txt
key value
TTL
cache
pub/sub
streams
```

## Como usar as fontes

Não tente ler tudo.

Use assim:

```txt
1. Leia a introdução.
2. Faça o exemplo inicial.
3. Volte para o projeto.
4. Quando travar, pesquise na documentação.
5. Documente o que aprendeu.
```
