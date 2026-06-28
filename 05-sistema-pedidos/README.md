# 05 — Sistema de Pedidos

## Nível

**Júnior**

## Nome do projeto

**Sistema de Pedidos**

## Foco principal

Transações, itens de pedido, cálculo de total, fluxo de status e baixa de estoque

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Criar pedidos com itens, validar estoque e controlar status de compra.

## O que será usado

- Java 21
- Spring Boot
- PostgreSQL
- Spring Data JPA
- JUnit
- Docker

## O que vou aprender neste projeto

- Transações com @Transactional
- Agregados simples
- Enums de status
- Cálculo de subtotal e total
- Consistência de estoque
- Regras de negócio reais

## Requisitos funcionais

- [ ] Criar pedido
- [ ] Adicionar múltiplos itens
- [ ] Calcular valor total
- [ ] Confirmar pedido
- [ ] Cancelar pedido
- [ ] Listar pedidos por cliente

## Endpoints esperados

- `POST /pedidos`
- `GET /pedidos/{id}`
- `GET /clientes/{id}/pedidos`
- `PATCH /pedidos/{id}/confirmar`
- `PATCH /pedidos/{id}/cancelar`

## Como fazer

1. Criar entidades Order e OrderItem
2. Criar enum OrderStatus
3. Buscar cliente e produtos existentes
4. Validar estoque antes de confirmar
5. Reduzir estoque dentro de transação
6. Criar testes de estoque insuficiente, pedido sem item e cancelamento inválido

## Conceitos avaliados

- Transactions
- Aggregate
- State Machine básico
- Consistency
- Domain Rules

## Organização sugerida

```text
05-sistema-pedidos/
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
