# Mapa do Repositório

Este documento explica a função de cada pasta do repositório.

## Raiz

```txt
README.md
COMECE_AQUI.md
docs/
apps/
tracks/
templates/
diagrams/
postman/
scripts/
.github/
```

## `docs/`

Documentação global do roadmap.

Aqui ficam documentos que servem para qualquer trilha, como:

- como escolher Java ou Node;
- como estudar;
- como pesquisar;
- padrões de API;
- padrões de erro;
- padrões de teste;
- como fazer code review;
- como apresentar no GitHub.

## `apps/web-admin`

Frontend compartilhado.

Este frontend deve consumir tanto a API Java quanto a API Node/NestJS.

Ele não precisa ser bonito, mas precisa ser funcional.

## `tracks/java-springboot`

Trilha Java.

Contém projetos implementados com:

- Java
- Spring Boot
- Spring Security
- JPA
- PostgreSQL
- Kafka
- Redis
- JUnit

## `tracks/node-nestjs`

Trilha Node/NestJS.

Contém projetos implementados com:

- Node.js
- TypeScript
- NestJS
- Prisma ou TypeORM
- PostgreSQL
- Redis
- BullMQ
- Kafka
- Jest

## `templates`

Modelos reutilizáveis:

- README de projeto
- ADR
- Pull Request
- documentação técnica

## `diagrams`

Diagramas Mermaid de arquitetura, banco, fluxos e eventos.

## `postman`

Collections para testar APIs manualmente.

## `.github`

Configuração de CI/CD, issues e pull requests.
