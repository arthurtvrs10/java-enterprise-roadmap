# 18 — Motor de Workflow e Regras

## Nível

**Sênior**

## Nome do projeto

**Motor de Workflow e Regras**

## Foco principal

Regras dinâmicas, versionamento, execução, auditoria e padrões Strategy/Chain

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Permitir que usuários configurem regras de negócio sem alterar código.

## O que será usado

- Java 21
- Spring Boot
- PostgreSQL
- Kafka opcional
- JUnit

## O que vou aprender neste projeto

- Rule Engine
- Strategy Pattern
- Chain of Responsibility
- Versionamento
- Histórico de execução
- Validação de regra

## Requisitos funcionais

- [ ] Criar workflow
- [ ] Criar condições
- [ ] Criar ações
- [ ] Ativar/desativar
- [ ] Executar por evento
- [ ] Registrar histórico
- [ ] Versionar regras

## Endpoints esperados

- `POST /workflows`
- `POST /workflows/{id}/conditions`
- `POST /workflows/{id}/actions`
- `PATCH /workflows/{id}/activate`
- `POST /workflows/execute`

## Como fazer

1. Modelar Workflow, Condition e Action
2. Criar operadores como EQUALS, GREATER_THAN e CONTAINS
3. Criar actions como SEND_NOTIFICATION e CHANGE_STATUS
4. Criar executor de workflow
5. Registrar input/output/erro
6. Testar regra mal configurada e múltiplas regras válidas

## Conceitos avaliados

- Rules Engine
- Strategy
- Chain of Responsibility
- Audit
- Versioning

## Organização sugerida

```text
18-workflow-engine/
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
