# 11 — Marketplace

## Nível

**Pleno**

## Nome do projeto

**Marketplace**

## Foco principal

Domínio mais complexo, compradores, vendedores, avaliações, vendas e DDD básico

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Construir uma plataforma onde vendedores anunciam produtos e compradores realizam compras.

## O que será usado

- Java 21
- Spring Boot
- PostgreSQL
- Redis opcional
- Kafka opcional
- JUnit

## O que vou aprender neste projeto

- Modelagem de domínio complexa
- DDD tático básico
- Agregados
- Separação por contexto
- Regras de autorização
- Avaliações vinculadas à compra

## Requisitos funcionais

- [ ] Cadastrar vendedor
- [ ] Cadastrar comprador
- [ ] Cadastrar produto por vendedor
- [ ] Comprar produto
- [ ] Avaliar produto
- [ ] Favoritar produto
- [ ] Listar vendas por vendedor

## Endpoints esperados

- `POST /sellers`
- `POST /buyers`
- `POST /sellers/{id}/products`
- `POST /orders`
- `POST /products/{id}/reviews`
- `GET /sellers/{id}/sales`

## Como fazer

1. Separar pacotes por domínio
2. Modelar Buyer, Seller, Product, Order e Review
3. Garantir que vendedor não compra próprio produto
4. Garantir que avaliação só existe após compra
5. Criar testes de regras complexas
6. Documentar decisões de domínio

## Conceitos avaliados

- DDD
- Aggregates
- Domain Rules
- Authorization
- Modeling

## Organização sugerida

```text
11-marketplace/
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
