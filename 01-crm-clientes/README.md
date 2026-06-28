# 01 — CRM de Clientes

## Nível

**Júnior**

## Nome do projeto

**CRM de Clientes**

## Foco principal

CRUD profissional, validação, paginação, DTOs, exceções e PostgreSQL

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Substituir uma planilha de clientes por uma API REST organizada, validada e testável.

## O que será usado

- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- PostgreSQL
- Bean Validation
- Docker
- JUnit
- Mockito

## O que vou aprender neste projeto

- Camadas Controller, Service, Repository
- DTOs de entrada e saída
- Validações com Bean Validation
- Tratamento global de erros
- Paginação e ordenação
- Relacionamento futuro com pedidos
- Testes unitários de regras de negócio

## Requisitos funcionais

- [ ] Cadastrar cliente
- [ ] Listar clientes com paginação
- [ ] Buscar por ID
- [ ] Buscar por nome, CPF e e-mail
- [ ] Editar cliente
- [ ] Inativar cliente
- [ ] Impedir CPF/e-mail duplicados

## Endpoints esperados

- `POST /clientes`
- `GET /clientes`
- `GET /clientes/{id}`
- `GET /clientes?nome=&status=&page=&size=`
- `PUT /clientes/{id}`
- `PATCH /clientes/{id}/inativar`

## Como fazer

1. Criar a entidade Cliente com campos obrigatórios e status
2. Criar DTOs para create, update e response
3. Implementar repository com buscas por CPF, e-mail e nome
4. Implementar service com validações de duplicidade
5. Criar controller REST
6. Criar GlobalExceptionHandler
7. Configurar PostgreSQL via Docker Compose
8. Criar testes para cadastro válido, duplicidade e busca inexistente

## Conceitos avaliados

- REST
- CRUD
- DTO
- Entity
- Repository
- Service Layer
- Validation
- HTTP Status
- Pagination

## Organização sugerida

```text
01-crm-clientes/
├── README.md
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── frontend/
│   ├── src/
│   └── package.json
├── docs/
│   ├── regras-de-negocio.md
│   ├── endpoints.md
│   ├── modelo-banco.md
│   └── decisoes-tecnicas.md
├── docker-compose.yml
└── .env.example
```

## Documentação obrigatória

Na pasta `docs/`, documentar:

- Regras de negócio
- Casos de borda
- Modelo de banco de dados
- Endpoints
- Decisões técnicas
- Melhorias futuras

## Como rodar

Quando o projeto for implementado, preencher os comandos reais aqui.

Exemplo:

```bash
docker compose up -d
cd backend
./mvnw spring-boot:run
```

## Como testar

Quando os testes forem implementados:

```bash
cd backend
./mvnw test
```

## Checklist de entrega

- [ ] Código criado
- [ ] Banco configurado
- [ ] Docker Compose funcionando
- [ ] Endpoints implementados
- [ ] Validações implementadas
- [ ] Tratamento de erros implementado
- [ ] Testes principais criados
- [ ] README atualizado
- [ ] Documentação técnica preenchida
- [ ] Commits organizados

## Melhorias futuras

Depois que a versão básica funcionar, evoluir com:

- Mais testes
- Observabilidade
- Logs estruturados
- Melhor tratamento de erros
- CI/CD
- Frontend simples
- Documentação OpenAPI/Swagger
