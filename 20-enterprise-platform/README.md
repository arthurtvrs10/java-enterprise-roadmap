# 20 — Plataforma Comercial Global

## Nível

**Sênior**

## Nome do projeto

**Plataforma Comercial Global**

## Foco principal

Arquitetura completa com gateway, auth, domínio, Kafka, Redis, CI/CD e observabilidade

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Integrar tudo em uma plataforma comercial próxima de um ambiente de empresa grande.

## O que será usado

- Java 21
- Spring Boot
- Spring Security
- Spring Cloud Gateway
- Kafka
- PostgreSQL
- Redis
- Docker
- GitHub Actions
- Prometheus
- Grafana
- Testcontainers

## O que vou aprender neste projeto

- Arquitetura de ponta a ponta
- Microsserviços
- Event Driven
- Segurança
- CI/CD
- Observabilidade
- Testes
- Resiliência

## Requisitos funcionais

- [ ] Auth
- [ ] Usuários
- [ ] Clientes
- [ ] Produtos
- [ ] Pedidos
- [ ] Pagamentos
- [ ] Notificações
- [ ] Relatórios
- [ ] Auditoria
- [ ] Métricas

## Endpoints esperados

- `Todos os endpoints versionados em /api/v1 via gateway`

## Como fazer

1. Definir arquitetura dos serviços
2. Criar contratos de API
3. Criar eventos Kafka
4. Configurar docker-compose geral
5. Adicionar gateway e auth
6. Integrar serviços principais
7. Adicionar Redis e observabilidade
8. Criar pipeline CI
9. Documentar decisões técnicas como ADRs

## Conceitos avaliados

- Enterprise Architecture
- Microservices
- Event Driven
- CI/CD
- Observability
- Resilience
- DDD
- Clean Architecture

## Organização sugerida

```text
20-enterprise-platform/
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
