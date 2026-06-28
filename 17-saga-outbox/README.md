# 17 — Pedidos Distribuídos com Saga e Outbox

## Nível

**Sênior**

## Nome do projeto

**Pedidos Distribuídos com Saga e Outbox**

## Foco principal

Consistência eventual, compensação, outbox, saga e idempotência em microsserviços

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Coordenar pedido, estoque, pagamento e notificação sem transação distribuída tradicional.

## O que será usado

- Java 21
- Spring Boot
- Kafka
- PostgreSQL
- Docker Compose
- Scheduler
- JUnit

## O que vou aprender neste projeto

- Saga Pattern
- Outbox Pattern
- Compensação
- Consistência eventual
- Eventos confiáveis
- Consumers idempotentes

## Requisitos funcionais

- [ ] Criar pedido
- [ ] Reservar estoque
- [ ] Processar pagamento
- [ ] Confirmar pedido
- [ ] Compensar falhas
- [ ] Publicar eventos via outbox

## Endpoints esperados

- `POST /orders`
- `GET /orders/{id}/saga-status`
- `POST /payments/webhook`

## Como fazer

1. Criar serviços Order, Stock, Payment e Notification
2. Criar tabela outbox em cada serviço
3. Publicar eventos após commit local
4. Criar orquestração ou coreografia de saga
5. Implementar compensação de estoque
6. Testar falha no pagamento e evento duplicado

## Conceitos avaliados

- Saga
- Outbox
- Eventual Consistency
- Distributed Systems
- Idempotency

## Organização sugerida

```text
17-saga-outbox/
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
