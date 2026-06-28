# 04 — Catálogo de Produtos

## Nível

**Júnior**

## Nome do projeto

**Catálogo de Produtos**

## Foco principal

Modelagem relacional, filtros, categorias, estoque e preço

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Criar uma API de produtos usada por vendedores e pelo sistema de pedidos.

## O que será usado

- Java 21
- Spring Boot
- Spring Data JPA
- PostgreSQL
- Docker
- JUnit

## O que vou aprender neste projeto

- Relacionamentos ManyToOne
- Consultas com filtros
- JPQL ou Specifications
- Regras de estoque
- Uso correto de BigDecimal
- SKU único

## Requisitos funcionais

- [ ] Cadastrar categorias
- [ ] Cadastrar produtos
- [ ] Filtrar por nome, categoria e preço
- [ ] Atualizar estoque
- [ ] Inativar produto
- [ ] Listar produtos disponíveis

## Endpoints esperados

- `POST /categorias`
- `GET /categorias`
- `POST /produtos`
- `GET /produtos`
- `GET /produtos/{id}`
- `PATCH /produtos/{id}/estoque`
- `PATCH /produtos/{id}/inativar`

## Como fazer

1. Criar entidades Category e Product
2. Criar regras de SKU único e preço positivo
3. Implementar filtros combináveis
4. Criar paginação e ordenação
5. Criar endpoint para ajuste de estoque
6. Testar produto sem estoque e SKU duplicado

## Conceitos avaliados

- JPA Relationships
- BigDecimal
- Filters
- Pagination
- Stock Control

## Organização sugerida

```text
04-catalogo-produtos/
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
