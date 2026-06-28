# 13 — Pagamentos com Webhook

## Nível

**Pleno**

## Nome do projeto

**Pagamentos com Webhook**

## Foco principal

Integração externa, webhooks, idempotência, estados de pagamento

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Simular gateway de pagamento e atualizar pedidos de forma segura.

## O que será usado

- Java 21
- Spring Boot
- PostgreSQL
- Webhook fake
- Kafka opcional
- JUnit

## O que vou aprender neste projeto

- Webhooks
- Idempotência
- Estados de pagamento
- Validação de valor
- Reprocessamento
- Integração externa resiliente

## Requisitos funcionais

- [ ] Criar cobrança
- [ ] Consultar pagamento
- [ ] Receber webhook
- [ ] Atualizar pedido
- [ ] Registrar tentativas
- [ ] Reprocessar webhook

## Endpoints esperados

- `POST /payments`
- `GET /payments/{id}`
- `POST /payments/webhook`
- `POST /payments/{id}/reprocessar`

## Como fazer

1. Criar Payment entity
2. Criar PaymentStatus enum
3. Criar endpoint de webhook
4. Salvar externalPaymentId
5. Ignorar webhook duplicado
6. Validar valor do pedido
7. Testar webhook fora de ordem

## Conceitos avaliados

- Webhook
- Idempotency
- External Integration
- Payment State Machine

## Organização sugerida

```text
13-pagamentos-webhook/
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
