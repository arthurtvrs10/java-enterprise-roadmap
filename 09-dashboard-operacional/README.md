# 09 — Dashboard Operacional

## Nível

**Júnior+**

## Nome do projeto

**Dashboard Operacional**

## Foco principal

SQL, métricas de negócio, agregações e performance de consulta

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Criar endpoints de métricas para diretoria acompanhar vendas, clientes e pedidos.

## O que será usado

- Java 21
- Spring Boot
- PostgreSQL
- SQL Nativo/JPQL
- React simples opcional
- JUnit

## O que vou aprender neste projeto

- GROUP BY
- SUM
- COUNT
- AVG
- Filtros por período
- Relatórios
- Consultas otimizadas
- DTOs de dashboard

## Requisitos funcionais

- [ ] Total de pedidos
- [ ] Faturamento mensal
- [ ] Ticket médio
- [ ] Produtos mais vendidos
- [ ] Clientes mais ativos
- [ ] Pedidos por status

## Endpoints esperados

- `GET /dashboard/resumo?inicio=&fim=`
- `GET /dashboard/produtos-mais-vendidos`
- `GET /dashboard/pedidos-por-status`
- `GET /dashboard/receita-mensal`

## Como fazer

1. Criar DashboardController
2. Criar queries agregadas
3. Criar DTOs de resposta
4. Ignorar pedidos cancelados no faturamento
5. Adicionar filtros obrigatórios por data
6. Testar períodos sem venda e divisão por zero

## Conceitos avaliados

- SQL Aggregation
- Reports
- Performance
- Business Metrics

## Organização sugerida

```text
09-dashboard-operacional/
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
