# 16 — SaaS Multiempresa

## Nível

**Sênior**

## Nome do projeto

**SaaS Multiempresa**

## Foco principal

Multi-tenancy, isolamento de dados, planos, permissões e limites por empresa

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Transformar o sistema em uma plataforma SaaS usada por várias empresas com dados isolados.

## O que será usado

- Java 21
- Spring Boot
- PostgreSQL
- JWT
- Redis opcional
- Docker
- JUnit

## O que vou aprender neste projeto

- Multi-tenancy
- Tenant ID
- RBAC por empresa
- Limites de plano
- Assinatura
- Isolamento de dados
- Testes de segurança

## Requisitos funcionais

- [ ] Criar empresa
- [ ] Criar usuários por empresa
- [ ] Definir planos
- [ ] Bloquear empresa suspensa
- [ ] Isolar clientes/produtos/pedidos por tenant
- [ ] Admin global e admin da empresa

## Endpoints esperados

- `POST /organizations`
- `POST /organizations/{id}/users`
- `GET /me/organization`
- `PATCH /organizations/{id}/plan`
- `PATCH /organizations/{id}/suspend`

## Como fazer

1. Criar entidade Organization/Tenant
2. Adicionar tenantId em entidades
3. Extrair tenant do JWT
4. Criar filtro para validar tenant
5. Aplicar tenant em queries
6. Criar testes provando que empresa A não acessa empresa B
7. Implementar limites por plano

## Conceitos avaliados

- SaaS
- Multi-tenancy
- Data Isolation
- RBAC
- Plans

## Organização sugerida

```text
16-saas-multitenant/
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
