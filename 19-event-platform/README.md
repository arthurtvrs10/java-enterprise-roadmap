# 19 — Plataforma de Processamento de Eventos

## Nível

**Sênior**

## Nome do projeto

**Plataforma de Processamento de Eventos**

## Foco principal

Alta escala, ingestão de eventos, rate limit, Kafka, workers e observabilidade

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Receber grande volume de eventos, validar, publicar, processar e medir falhas.

## O que será usado

- Java 21
- Spring Boot
- Kafka
- Redis
- PostgreSQL ou MongoDB
- Prometheus
- Docker

## O que vou aprender neste projeto

- Ingestão de eventos
- Backpressure
- Rate limiting
- Workers
- Idempotência
- Métricas de volume
- DLQ

## Requisitos funcionais

- [ ] Receber eventos via API
- [ ] Validar schema
- [ ] Publicar no Kafka
- [ ] Processar em workers
- [ ] Ignorar duplicados
- [ ] Aplicar rate limit
- [ ] Expor métricas

## Endpoints esperados

- `POST /events`
- `GET /events/{id}`
- `GET /metrics/events`

## Como fazer

1. Criar endpoint /events
2. Definir EventEnvelope
3. Validar eventId único
4. Publicar no Kafka
5. Criar workers por tipo de evento
6. Criar Redis para rate limit
7. Medir eventos por segundo e falhas
8. Testar carga simples

## Conceitos avaliados

- Streaming
- Rate Limit
- Backpressure
- Async Workers
- High Throughput

## Organização sugerida

```text
19-event-platform/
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
